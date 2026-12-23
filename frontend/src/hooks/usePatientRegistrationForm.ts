import { useState, useCallback, useEffect, useRef } from 'react';
import { patientApi, PatientDemographics, PatientIDResponse } from '../api/patientApi';
import axios, { CancelTokenSource } from 'axios';

interface UsePatientRegistrationFormResult {
  formData: PatientDemographics;
  patientId: string | null;
  loading: boolean;
  error: string | null;
  onFieldChange: (field: keyof PatientDemographics, value: string) => void;
  submit: () => Promise<void>;
  reset: () => void;
}

const initialFormData: PatientDemographics = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: 'unknown',
  address: '',
  phone: '',
  email: '',
};

function sanitizeInput(value: string, maxLength = 255): string {
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    return trimmed.substring(0, maxLength);
  }
  // Basic sanitization
  return trimmed.replace(/<script.*?>.*?<\/script>/gi, '');
}

export function usePatientRegistrationForm(): UsePatientRegistrationFormResult {
  const [formData, setFormData] = useState<PatientDemographics>(initialFormData);
  const [patientId, setPatientId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const cancelTokenRef = useRef<CancelTokenSource | null>(null);

  useEffect(() => {
    return () => {
      if (cancelTokenRef.current) {
        cancelTokenRef.current.cancel();
      }
    };
  }, []);

  const onFieldChange = useCallback(
    (field: keyof PatientDemographics, value: string) => {
      const sanitizedValue = sanitizeInput(value);
      setFormData(prev => ({ ...prev, [field]: sanitizedValue }));
    },
    []
  );

  const submit = useCallback(async () => {
    setLoading(true);
    setError(null);
    setPatientId(null);
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel();
    }
    cancelTokenRef.current = axios.CancelToken.source();
    try {
      const result: PatientIDResponse = await patientApi.registerPatient(formData, cancelTokenRef.current);
      setPatientId(result.patientId);
    } catch (err) {
      const message = (err instanceof Error) ? err.message : 'Unknown error occurred.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [formData]);

  const reset = useCallback(() => {
    setFormData(initialFormData);
    setPatientId(null);
    setError(null);
    setLoading(false);
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel();
    }
  }, []);

  return { formData, patientId, loading, error, onFieldChange, submit, reset };
}
