import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type QuoteKind = "product" | "category";
export type QuoteItem = { id: string; kind: QuoteKind; qty: number };

type Actions = {
  add: (id: string, kind: QuoteKind, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  setDrawer: (open: boolean) => void;
  setQuick: (slug: string | null) => void;
  notify: (msg: string) => void;
  subscribe: (fn: () => void) => () => void;
  hasSnapshot: (id: string) => boolean;
};

type ItemsSlice = {
  items: QuoteItem[];
  count: number;
  has: (id: string) => boolean;
};

type Store = Actions & {
  items: QuoteItem[];
  count: number;
  has: (id: string) => boolean;
  drawer: boolean;
  quick: string | null;
  toast: { id: number; msg: string } | null;
};

const ActionsCtx = createContext<Actions | null>(null);
const ItemsCtx = createContext<ItemsSlice | null>(null);
const DrawerCtx = createContext<boolean>(false);
const QuickCtx = createContext<string | null>(null);
const ToastCtx = createContext<{ id: number; msg: string } | null>(null);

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
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [quick, setQuick] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const slugsRef = useRef<Set<string>>(new Set());
  const listenersRef = useRef<Set<() => void>>(new Set());

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const initial = load();
    slugsRef.current = new Set(initial.map((i) => i.id));
    setItems(initial);
    setLoaded(true);
    listenersRef.current.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    slugsRef.current = new Set(items.map((i) => i.id));
    listenersRef.current.forEach((fn) => fn());
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — keep in memory */
    }
  }, [items, loaded]);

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

  // lock page scroll while an overlay is open
  useEffect(() => {
    const locked = drawer || quick !== null;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawer, quick]);

  const subscribe = useCallback((fn: () => void) => {
    listenersRef.current.add(fn);
    return () => {
      listenersRef.current.delete(fn);
    };
  }, []);

  const hasSnapshot = useCallback((id: string) => slugsRef.current.has(id), []);

  const actions = useMemo<Actions>(
    () => ({ add, remove, setQty, clear, setDrawer, setQuick, notify, subscribe, hasSnapshot }),
    [add, remove, setQty, clear, notify, subscribe, hasSnapshot]
  );

  const itemsSlice = useMemo<ItemsSlice>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      has: (id: string) => slugsRef.current.has(id),
    }),
    [items]
  );

  return (
    <ActionsCtx.Provider value={actions}>
      <ItemsCtx.Provider value={itemsSlice}>
        <DrawerCtx.Provider value={drawer}>
          <QuickCtx.Provider value={quick}>
            <ToastCtx.Provider value={toast}>{children}</ToastCtx.Provider>
          </QuickCtx.Provider>
        </DrawerCtx.Provider>
      </ItemsCtx.Provider>
    </ActionsCtx.Provider>
  );
}

export function useStoreActions(): Actions {
  const v = useContext(ActionsCtx);
  if (!v) throw new Error("useStoreActions must be used inside <StoreProvider>");
  return v;
}

export function useInQuote(slug: string): boolean {
  const { subscribe, hasSnapshot } = useStoreActions();
  return useSyncExternalStore(
    subscribe,
    () => hasSnapshot(slug),
    () => false
  );
}

export function useQuoteCount(): number {
  const slice = useContext(ItemsCtx);
  if (!slice) throw new Error("useQuoteCount must be used inside <StoreProvider>");
  return slice.count;
}

export function useDrawerState(): [boolean, (open: boolean) => void] {
  return [useContext(DrawerCtx), useStoreActions().setDrawer];
}

export function useQuickState(): [string | null, (slug: string | null) => void] {
  return [useContext(QuickCtx), useStoreActions().setQuick];
}

export function useToastState() {
  return useContext(ToastCtx);
}

export function useStore(): Store {
  const actions = useStoreActions();
  const itemsSlice = useContext(ItemsCtx)!;
  const drawer = useContext(DrawerCtx);
  const quick = useContext(QuickCtx);
  const toast = useContext(ToastCtx);
  return {
    ...actions,
    items: itemsSlice.items,
    count: itemsSlice.count,
    has: itemsSlice.has,
    drawer,
    quick,
    toast,
  };
}
