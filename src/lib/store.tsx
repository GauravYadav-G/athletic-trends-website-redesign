import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type QuoteKind = "product" | "category";
export type QuoteItem = { id: string; kind: QuoteKind; qty: number };

type Store = {
  items: QuoteItem[];
  count: number;
  has: (id: string) => boolean;
  add: (id: string, kind: QuoteKind, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  drawer: boolean;
  setDrawer: (open: boolean) => void;
  quick: string | null;
  setQuick: (slug: string | null) => void;
  toast: { id: number; msg: string } | null;
  notify: (msg: string) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "at-quote-v1";

function load(): QuoteItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as QuoteItem[]) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.id === "string") : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>(load);
  const [drawer, setDrawer] = useState(false);
  const [quick, setQuick] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — keep in memory */
    }
  }, [items]);

  const notify = useCallback((msg: string) => {
    window.clearTimeout(timer.current);
    setToast({ id: Date.now(), msg });
    timer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const add = useCallback((id: string, kind: QuoteKind, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id, kind, qty }];
    });
  }, []);

  const remove = useCallback((id: string) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setItems((p) => p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(999, qty)) } : i))),
    []
  );
  const clear = useCallback(() => setItems([]), []);
  const has = useCallback((id: string) => items.some((i) => i.id === id), [items]);

  // lock page scroll while an overlay is open
  useEffect(() => {
    const locked = drawer || quick !== null;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawer, quick]);

  const value = useMemo<Store>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      has,
      add,
      remove,
      setQty,
      clear,
      drawer,
      setDrawer,
      quick,
      setQuick,
      toast,
      notify,
    }),
    [items, has, add, remove, setQty, clear, drawer, quick, toast, notify]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}
