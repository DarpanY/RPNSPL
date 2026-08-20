import { useEffect, useState } from "react";
import api from "./api";

/**
 * Fetches from the given API path; falls back to local demo data
 * if the request fails (e.g. backend not yet deployed/connected).
 * This lets the design render fully standalone at any point.
 */
export function useContent(path, fallback) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api
      .get(path)
      .then((res) => {
        if (!cancelled && res.data && (!Array.isArray(res.data) || res.data.length > 0)) {
          setData(res.data);
        }
      })
      .catch(() => {
        // silently keep fallback data
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return { data, loading };
}
