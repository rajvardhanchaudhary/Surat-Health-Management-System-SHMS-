import { useState, useEffect, useCallback, useRef } from "react";
import { fetchClinicalData, ClinicalData, ApiError } from "../api/clinicalDataApi";

interface UseClinicalDataResult {
  data: ClinicalData | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useClinicalData(patientId: string | null): UseClinicalDataResult {
  const [data, setData] = useState<ClinicalData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const loadData = useCallback(() => {
    if (!patientId) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    abortControllerRef.current?.abort();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);
    setError(null);

    fetchClinicalData(patientId, abortController.signal)
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err: ApiError | { message: string; status: number }) => {
        if (err.status === 0 && err.message === "Request cancelled") {
          // do nothing on cancellation
          return;
        }
        setError(err.message ?? "Unknown error occurred.");
        setLoading(false);
      });
  }, [patientId]);

  useEffect(() => {
    loadData();
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [loadData]);

  const refresh = useCallback(() => {
    loadData();
  }, [loadData]);

  return { data, loading, error, refresh };
}
