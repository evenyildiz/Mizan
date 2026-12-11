// Harcamaların uygulama içindeki deposu.
// Açılışta cihazdaki kayıttan yüklenir, her değişiklikte hemen kaydedilir
// (bkz. storage.ts). Ekranlar veriye sadece buradan ulaşır.

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { COLOR_CHOICES, DEFAULT_CATEGORIES } from "../design/palettes";
import { newId } from "./format";
import { STORAGE_KEY, askPersistentStorage, loadData, saveData } from "./storage";
import type { Category, Expense, NewExpense } from "./types";

type State = { expenses: Expense[]; categories: Category[] };

type Action =
  | { type: "add"; expense: Expense }
  | { type: "update"; id: string; changes: Partial<NewExpense> }
  | { type: "remove"; id: string }
  | { type: "restore"; expense: Expense }
  | { type: "addCategory"; category: Category }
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
};

const Ctx = createContext<Store | null>(null);

function initialState(): { state: State; issue: StorageIssue; canSave: boolean } {
  const r = loadData();
  if (r.status === "ok") return { state: r.data, issue: null, canSave: true };
  const fresh = { expenses: [], categories: DEFAULT_CATEGORIES };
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
    const ok = saveData(state.expenses, state.categories);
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
          currency: "TRY",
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
