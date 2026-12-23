import axios, { AxiosError, AxiosInstance } from 'axios';

const baseURL = process.env.REACT_APP_API_BASE_URL || '';

const apiClient: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export interface PatientRegistrationData {
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO string yyyy-MM-dd
  email?: string;
  phone?: string;
  registrationType: 'online' | 'walk-in';
  [key: string]: any;
}

export interface ProvisionalPatientRecord {
  id: string; // Obfuscated or UUID string
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  registrationType: 'online' | 'walk-in';
  createdAt: string;
}

export interface ApiError {
  status: number;
  message: string;
}

// Helper functions for input sanitization and validation
function validateAndSanitize(registrationData: PatientRegistrationData): PatientRegistrationData {
  // Trim string fields
  const trimAndValidateString = (value: any, maxLength: number): string | undefined => {
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    if (trimmed.length === 0 || trimmed.length > maxLength) return undefined;
    // Basic sanitization: remove script tags, etc. (simple regex, for demo)
    const sanitized = trimmed.replace(/<script.*?>.*?<\/script>/gi, '');
    return sanitized;
  };

  const trimmed = {
    firstName: trimAndValidateString(registrationData.firstName, 100),
    lastName: trimAndValidateString(registrationData.lastName, 100),
    dateOfBirth: registrationData.dateOfBirth.trim(),
    email: registrationData.email ? trimAndValidateString(registrationData.email, 100) : undefined,
    phone: registrationData.phone ? trimAndValidateString(registrationData.phone, 20) : undefined,
    registrationType: registrationData.registrationType,
  };

  if (!trimmed.firstName || !trimmed.lastName || !trimmed.dateOfBirth) {
    throw { status: 400, message: 'Required fields are missing or invalid after sanitization.' };
  }

  // Additional validation such as date format or type checking can be added here

  return trimmed as PatientRegistrationData;
}

export async function registerPatient(
  registrationData: PatientRegistrationData,
  signal?: AbortSignal
): Promise<ProvisionalPatientRecord> {
  try {
    const sanitizedData = validateAndSanitize(registrationData);
    const response = await apiClient.post<ProvisionalPatientRecord>('/patients/pre-register', sanitizedData, { signal });
    return response.data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const axiosError = err as AxiosError;
      if (axiosError.response) {
        const status = axiosError.response.status;
        let message = 'An unknown error occurred.';
        if (status === 401) message = 'Unauthorized. Please login again.';
        else if (status === 403) message = 'Forbidden. You do not have permission.';
        else if (status === 404) message = 'API endpoint not found.';
        else if (axiosError.response.data && typeof axiosError.response.data === 'object') {
          const data = axiosError.response.data as any;
          if (data.message && typeof data.message === 'string') {
            message = data.message;
          }
        }
        throw { status, message };
      } else if (axiosError.request) {
        throw { status: 0, message: 'Network error or no response from server.' };
      } else {
        throw { status: 0, message: axiosError.message };
      }
    } else {
      throw { status: 0, message: 'Unexpected error.' };
    }
  }
}
