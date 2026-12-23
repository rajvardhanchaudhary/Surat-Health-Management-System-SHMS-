import { useState, useCallback, useEffect, useRef } from 'react';
import { PatientRegistrationData, ProvisionalPatientRecord, registerPatient, ApiError } from '../api/registrationApi';

interface UseRegistrationFormReturn {
  formData: PatientRegistrationData;
  setFormData: React.Dispatch<React.SetStateAction<PatientRegistrationData>>;
  isLoading: boolean;
  error: ApiError | null;
  registrationResult: ProvisionalPatientRecord | null;
  submitRegistration: () => Promise<void>;
  reset: () => void;
}

const defaultFormData: PatientRegistrationData = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  phone: '',
  registrationType: 'online',
};

export function useRegistrationForm(): UseRegistrationFormReturn {
  const [formData, setFormData] = useState<PatientRegistrationData>(defaultFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [registrationResult, setRegistrationResult] = useState<ProvisionalPatientRecord | null>(null);
  const abortController = useRef<AbortController | null>(null);

  const submitRegistration = useCallback(async () => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    setRegistrationResult(null);
    abortController.current = new AbortController();
    try {
      const result = await registerPatient(formData, abortController.current.signal);
      setRegistrationResult(result);
    } catch (e) {
      // We expect e to conform to ApiError interface
      const err = e as ApiError;
      if (err.message !== 'canceled') {
        setError(err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [formData, isLoading]);

  const reset = useCallback(() => {
    if (abortController.current) {
      abortController.current.abort();
    }
    setFormData(defaultFormData);
    setError(null);
    setRegistrationResult(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    return () => {
      if (abortController.current) {
        abortController.current.abort();
      }
    };
  }, []);

  return {
    formData,
    setFormData,
    isLoading,
    error,
    registrationResult,
    submitRegistration,
    reset,
  };
}
