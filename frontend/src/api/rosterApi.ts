import axios, { AxiosError, CancelTokenSource } from 'axios';

const baseURL = process.env.REACT_APP_API_BASE_URL || ''; // e.g., http://localhost:5000/api

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
}

export interface Room {
  id: string;
  name: string;
  floor?: string;
}

export interface RosterAvailability {
  doctors: Doctor[];
  rooms: Room[];
}

export interface AssignmentResponse {
  success: boolean;
  message?: string;
}

const axiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchRosterAvailability = async (date: string, cancelToken?: CancelTokenSource): Promise<RosterAvailability> => {
  try {
    const response = await axiosInstance.get<RosterAvailability>(`/roster/availability`, {
      params: { date },
      cancelToken: cancelToken?.token,
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      throw new Error('Request cancelled');
    }
    if (error && (error as AxiosError).response) {
      const status = (error as AxiosError).response?.status;
      if (status === 401) {
        throw new Error('Unauthorized access');
      } else if (status === 403) {
        throw new Error('Forbidden access');
      } else if (status === 404) {
        throw new Error('Roster not found for the given date');
      }
    }
    throw new Error('Failed to fetch roster availability');
  }
};

export const assignDoctorAndRoom = async (
  registrationId: string,
  doctorId: string,
  roomId: string,
  signal?: AbortSignal
): Promise<AssignmentResponse> => {
  try {
    const response = await axiosInstance.post<AssignmentResponse>(
      `/appointments/${registrationId}/assign`,
      {
        doctorId,
        roomId,
      },
      {
        signal,
      }
    );
    return response.data;
  } catch (error) {
    if ((error as any).name === 'AbortError') {
      throw new Error('Request aborted');
    }
    if (error && (error as AxiosError).response) {
      const status = (error as AxiosError).response?.status;
      if (status === 401) {
        throw new Error('Unauthorized access');
      } else if (status === 403) {
        throw new Error('Forbidden access');
      } else if (status === 404) {
        throw new Error('Appointment or resource not found');
      }
    }
    throw new Error('Failed to assign doctor and room');
  }
};
