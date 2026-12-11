// Harcamaların uygulama içindeki deposu.
// Şimdilik veriler sadece uygulama açıkken tutuluyor. Kalıcı kaydetme
// (kapatıp açınca durması) yol haritasındaki ayrı adımda buraya eklenecek;
// ekranlar bu dosyanın dışındaki hiçbir şeyi bilmeden çalışmaya devam edecek.

import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import { CATEGORY_COLORS, DEFAULT_CATEGORIES } from "../design/palettes";
import { newId } from "./format";
import type { Category, Expense, NewExpense } from "./types";

type State = { expenses: Expense[]; categories: Category[] };

type Action =
  | { type: "add"; expense: Expense }
  | { type: "update"; id: string; changes: Partial<NewExpense> }
  | { type: "remove"; id: string }
  | { type: "addCategory"; category: Category };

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
    case "remove":
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.id) };
    case "addCategory":
      return { ...state, categories: [...state.categories, action.category] };
  }
}

type Store = State & {
  addExpense: (input: NewExpense) => Expense;
  updateExpense: (id: string, changes: Partial<NewExpense>) => void;
  removeExpense: (id: string) => void;
  categoryById: (id: string) => Category;
  addCategory: (input: { name: string; emoji: string }) => Category;
};

const Ctx = createContext<Store | null>(null);

export function ExpensesProvider({ children, initial = [] }: { children: ReactNode; initial?: Expense[] }) {
  const [state, dispatch] = useReducer(reducer, { expenses: initial, categories: DEFAULT_CATEGORIES });

  const store = useMemo<Store>(() => {
    const fallback = state.categories[state.categories.length - 1];
    return {
      ...state,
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
      categoryById: (id) => state.categories.find((c) => c.id === id) ?? fallback,
      addCategory({ name, emoji }) {
        // renk: paletten henüz kullanılmamış ilk renk (hepsi kullanıldıysa sırayla)
        const used = new Set(state.categories.map((c) => c.color));
        const color =
          CATEGORY_COLORS.find((c) => !used.has(c)) ?? CATEGORY_COLORS[state.categories.length % CATEGORY_COLORS.length];
        const category: Category = { id: newId(), name: name.trim(), emoji, color };
        dispatch({ type: "addCategory", category });
        return category;
      },
    };
  }, [state]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useExpenses() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useExpenses, ExpensesProvider içinde kullanılmalı");
  return s;
}
