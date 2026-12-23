import { useState, useEffect, useCallback, useMemo } from 'react';
import { dataConsolidationApi, UnifiedSchema, ApiError } from '../api/dataConsolidationApi';

interface UseUnifiedSchemaResult {
  data: UnifiedSchema[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  hasData: boolean;
}

export function useUnifiedSchema(): UseUnifiedSchemaResult {
  const [data, setData] = useState<UnifiedSchema[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fetchIndex, setFetchIndex] = useState<number>(0); // to trigger refetch

  const fetchData = useCallback(() => {
    setFetchIndex(prev => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    dataConsolidationApi.getUnifiedSchema(controller.signal)
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((fetchError) => {
        if ((fetchError as any).statusCode === 0) {
          setError('Network error or request cancelled.');
        } else {
          // Sanitize error messages by encoding any HTML characters to avoid XSS
          const safeMessage = String((fetchError as ApiError).message || 'An unexpected error occurred.')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
          setError(safeMessage);
        }
        setData(null);
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [fetchIndex]);

  const hasData = useMemo(() => {
    return Array.isArray(data) && data.length > 0;
  }, [data]);

  return { data, loading, error, refetch: fetchData, hasData };
}
