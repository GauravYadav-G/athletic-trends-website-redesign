import Router, { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

const EMPTY_QUERY = new URLSearchParams();
let hydrated = false;

export function useRoute() {
  const router = useRouter();
  const [ready, setReady] = useState(() => hydrated);
  const address = router.asPath;

  useEffect(() => {
    hydrated = true;
    setReady(true);
  }, []);

  return useMemo(() => {
    const url = new URL(address, "https://athletictrends.invalid");
    return {
      path: url.pathname,
      query: ready ? url.searchParams : EMPTY_QUERY,
    };
  }, [address, ready]);
}

export type Route = ReturnType<typeof useRoute>;

export function navigate(to: string) {
  void Router.push(to, undefined, { scroll: Router.pathname !== "/equipment" });
}
