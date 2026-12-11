// Harcamaların uygulama içindeki deposu.
// Açılışta cihazdaki kayıttan yüklenir, her değişiklikte hemen kaydedilir
// (bkz. storage.ts). Ekranlar veriye sadece buradan ulaşır.

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { COLOR_CHOICES, DEFAULT_CATEGORIES } from "../design/palettes";
import { newId, setDisplayCurrency } from "./format";
import { DEFAULT_SETTINGS, STORAGE_KEY, askPersistentStorage, loadData, saveData } from "./storage";
import type { Category, Expense, NewExpense, Settings } from "./types";

type State = { expenses: Expense[]; categories: Category[]; settings: Settings };

type Action =
  | { type: "add"; expense: Expense }
  | { type: "update"; id: string; changes: Partial<NewExpense> }
  | { type: "remove"; id: string }
  | { type: "restore"; expense: Expense }
  | { type: "addCategory"; category: Category }
  | { type: "updateCategory"; id: string; changes: Partial<Omit<Category, "id">> }
  | { type: "removeCategory"; id: string }
  | { type: "restoreCategory"; category: Category; index: number }
  | { type: "setCurrency"; currency: string }
  /** başka bir sekmede değişiklik olunca */
  | { type: "replace"; state: State };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      return { ...state, expenses: [action.expense, ...state.expenses] };
    case "update":
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.id ? { ...e, ...action.changes, updatedAt: new Date().toISOString() } : e,
        ),
      };
    case "restore":
      // zaten varsa (ör. iki kez "Geri al") tekrar ekleme
      if (state.expenses.some((e) => e.id === action.expense.id)) return state;
      return { ...state, expenses: [action.expense, ...state.expenses] };
    case "remove":
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.id) };
    case "addCategory":
      return { ...state, categories: [...state.categories, action.category] };
    case "updateCategory":
      return {
        ...state,
        categories: state.categories.map((c) => (c.id === action.id ? { ...c, ...action.changes } : c)),
      };
    case "removeCategory":
      // güvenlik: harcaması olan veya son kalan kategori silinmez
      if (state.categories.length <= 1 || state.expenses.some((e) => e.categoryId === action.id)) return state;
      return { ...state, categories: state.categories.filter((c) => c.id !== action.id) };
    case "restoreCategory": {
      if (state.categories.some((c) => c.id === action.category.id)) return state;
      const categories = [...state.categories];
      categories.splice(Math.min(action.index, categories.length), 0, action.category);
      return { ...state, categories };
    }
    case "setCurrency":
      return { ...state, settings: { ...state.settings, currency: action.currency } };
    case "replace":
      return action.state;
  }
}

/** Kayıtla ilgili bir sorun varsa ekranda uyarı gösterilir */
export type StorageIssue = null | "corrupt" | "save-failed";

type Store = State & {
  storageIssue: StorageIssue;
  addExpense: (input: NewExpense) => Expense;
  updateExpense: (id: string, changes: Partial<NewExpense>) => void;
  removeExpense: (id: string) => void;
  /** silineni olduğu gibi geri koyar ("Geri al") */
  restoreExpense: (expense: Expense) => void;
  categoryById: (id: string) => Category;
  addCategory: (input: { name: string; emoji: string; color?: string }) => Category;
  /** yeni kategori için önerilen renk: paletten henüz kullanılmamış ilk renk */
  suggestColor: () => string;
  updateCategory: (id: string, changes: Partial<Omit<Category, "id">>) => void;
  /** kategorideki harcama sayısı (silinebilir mi diye bakmak için) */
  countInCategory: (id: string) => number;
  /** sadece harcaması yoksa ve son kategori değilse siler; silindiyse geri almak için bilgiyi döner */
  removeCategory: (id: string) => { category: Category; index: number } | null;
  restoreCategory: (category: Category, index: number) => void;
  setCurrency: (code: string) => void;
  /** Tüm verileri değiştirir (yedekten geri yükleme). Önce mevcut hali cihazda
   *  ayrı bir anahtara ("keto:onceki-hal") kopyalar; geri almak için eski hali döner. */
  replaceAll: (data: State) => State;
};

const Ctx = createContext<Store | null>(null);

/** Geri yüklemeden hemen önceki halin cihazdaki kopyası */
const PREVIOUS_KEY = "keto:onceki-hal";

function initialState(): { state: State; issue: StorageIssue; canSave: boolean } {
  const r = loadData();
  if (r.status === "ok") return { state: r.data, issue: null, canSave: true };
  const fresh = { expenses: [], categories: DEFAULT_CATEGORIES, settings: DEFAULT_SETTINGS };
  if (r.status === "corrupt") return { state: fresh, issue: "corrupt", canSave: r.backedUp };
  return { state: fresh, issue: null, canSave: true };
}

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(initialState);
  const [state, dispatch] = useReducer(reducer, boot.state);
  const [issue, setIssue] = useState<StorageIssue>(boot.issue);
  // en son kayıttaki (ya da kayıttan okunan) hal: aynıysa tekrar kaydetmeye gerek yok
  const saved = useRef<State>(boot.state);

  // Her değişiklikte hemen kaydet
  useEffect(() => {
    if (state === saved.current || !boot.canSave) return;
    saved.current = state;
    const ok = saveData(state.expenses, state.categories, state.settings);
    setIssue((i) => (ok ? (i === "save-failed" ? null : i) : "save-failed"));
  }, [state, boot.canSave]);

  // Keto iki sekmede açıksa, birinde yapılan değişiklik diğerine de yansısın
  useEffect(() => {
    askPersistentStorage();
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || e.newValue == null) return;
      const r = loadData();
      if (r.status !== "ok") return;
      saved.current = r.data;
      dispatch({ type: "replace", state: r.data });
    };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);

  // tutarlar bu para birimiyle gösterilir (alttaki ekranlar çizilmeden önce)
  setDisplayCurrency(state.settings.currency);

  const store = useMemo<Store>(() => {
    // renk önerisi: paletten henüz kullanılmamış ilk renk (hepsi kullanıldıysa sırayla)
    const suggestColor = () => {
      const used = new Set(state.categories.map((c) => c.color.toLowerCase()));
      return (
        COLOR_CHOICES.find((c) => !used.has(c.toLowerCase())) ?? COLOR_CHOICES[state.categories.length % COLOR_CHOICES.length]
      );
    };
    const fallback = state.categories[state.categories.length - 1];
    return {
      ...state,
      storageIssue: issue,
      addExpense(input) {
        const now = new Date().toISOString();
        const expense: Expense = {
          id: newId(),
          currency: state.settings.currency,
          ...input,
          note: input.note?.trim() || undefined,
          createdAt: now,
          updatedAt: now,
        };
        dispatch({ type: "add", expense });
        return expense;
      },
      updateExpense: (id, changes) => dispatch({ type: "update", id, changes }),
      removeExpense: (id) => dispatch({ type: "remove", id }),
      restoreExpense: (expense) => dispatch({ type: "restore", expense }),
      categoryById: (id) => state.categories.find((c) => c.id === id) ?? fallback,
      suggestColor,
      updateCategory: (id, changes) => dispatch({ type: "updateCategory", id, changes }),
      countInCategory: (id) => state.expenses.filter((e) => e.categoryId === id).length,
      removeCategory(id) {
        const index = state.categories.findIndex((c) => c.id === id);
        if (index < 0 || state.categories.length <= 1 || state.expenses.some((e) => e.categoryId === id)) return null;
        dispatch({ type: "removeCategory", id });
        return { category: state.categories[index], index };
      },
      restoreCategory: (category, index) => dispatch({ type: "restoreCategory", category, index }),
      setCurrency: (code) => dispatch({ type: "setCurrency", currency: code }),
      replaceAll(data) {
        const before: State = { expenses: state.expenses, categories: state.categories, settings: state.settings };
        try {
          localStorage.setItem(PREVIOUS_KEY, JSON.stringify({ version: 1, savedAt: new Date().toISOString(), ...before }));
        } catch {
          /* yer yoksa yine de devam: "Geri al" bellekteki kopyayla çalışır */
        }
        dispatch({ type: "replace", state: { expenses: data.expenses, categories: data.categories, settings: data.settings } });
        return before;
      },
      addCategory({ name, emoji, color = suggestColor() }) {
        const category: Category = { id: newId(), name: name.trim(), emoji, color };
        dispatch({ type: "addCategory", category });
        return category;
      },
    };
  }, [state, issue]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useExpenses() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useExpenses, ExpensesProvider içinde kullanılmalı");
  return s;
}
