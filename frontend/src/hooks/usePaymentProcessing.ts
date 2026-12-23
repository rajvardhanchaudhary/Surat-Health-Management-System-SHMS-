import { useState, useCallback, useEffect, useRef } from "react";
import { PaymentRequest, PaymentResponse, processPayment, PaymentApiError } from "../api/paymentApi";

interface UsePaymentProcessingReturn {
  processing: boolean;
  error: string | null;
  successResponse: PaymentResponse | null;
  processPaymentRequest: (payment: PaymentRequest) => Promise<void>;
  reset: () => void;
}

export function usePaymentProcessing(): UsePaymentProcessingReturn {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successResponse, setSuccessResponse] = useState<PaymentResponse | null>(null);

  // Mutable flag to manage concurrent calls
  const processingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);

  const processPaymentRequest = useCallback(async (payment: PaymentRequest) => {
    if (processingRef.current) {
      // Prevent concurrent executions
      return;
    }
    processingRef.current = true;
    setProcessing(true);
    setError(null);
    setSuccessResponse(null);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await processPayment(payment, controller.signal);
      if (mountedRef.current) {
        setSuccessResponse(response);
      }
    } catch (err) {
      if (err instanceof PaymentApiError) {
        if (mountedRef.current) {
          setError(err.message);
        }
      } else if (err instanceof DOMException && err.name === "AbortError") {
        // Ignore abort errors
      } else {
        if (mountedRef.current) {
          setError("An unexpected error occurred during payment processing.");
        }
      }
    } finally {
      if (mountedRef.current) {
        setProcessing(false);
      }
      processingRef.current = false;
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setSuccessResponse(null);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setProcessing(false);
    processingRef.current = false;
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    processing,
    error,
    successResponse,
    processPaymentRequest,
    reset,
  };
}
