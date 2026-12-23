import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchConsolidatedClinicalData, ClinicalDataItem, ApiError } from '../api/consolidatedClinicalDataApi';
import axios, { CancelTokenSource } from 'axios';

interface UseConsolidatedDataResult {
  data: ClinicalDataItem[] | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export const useConsolidatedData = (patientId: string | null): UseConsolidatedDataResult => {
  const [data, setData] = useState<ClinicalDataItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  const reload = useCallback(() => {
    setTrigger(prev => prev + 1);
  }, []);

  useEffect(() => {
    if (!patientId) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const cancelTokenSource: CancelTokenSource = axios.CancelToken.source();
    setLoading(true);
    setError(null);

    fetchConsolidatedClinicalData(patientId, cancelTokenSource)
      .then(response => {
        setData(response.clinicalData);
        setLoading(false);
      })
      .catch((err: ApiError) => {
        if (err.status === 499) {
          // Request was cancelled, do nothing
          return;
        }
        setError(err.message);
        setLoading(false);
      });

    return () => {
      cancelTokenSource.cancel();
    };
  }, [patientId, trigger]);

  // Memoize data to avoid unnecessary rerenders
  const memoizedData = useMemo(() => data, [data]);

  return { data: memoizedData, loading, error, reload };
};
