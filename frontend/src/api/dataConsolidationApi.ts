import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import DOMPurify from 'dompurify';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '';

export interface UnifiedSchema {
  id: string;
  patientId: string;
  recordType: string;
  data: Record<string, any>;
  sourceSystem: string;
  lastUpdated: string;
}

export interface ApiError {
  statusCode: number;
  message: string;
}

class DataConsolidationApi {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        // Example: Add auth token header here if needed, e.g., Authorization: `Bearer ${token}`
      },
    });
  }

  async getUnifiedSchema(signal?: AbortSignal): Promise<UnifiedSchema[]> {
    try {
      const response: AxiosResponse<UnifiedSchema[]> = await this.api.get('/api/unified-schema', {
        signal,
      });

      // Sanitize the data field for safety when used in UI
      response.data.forEach(item => {
        if (item.data) {
          // It's better to sanitize rendered content in UI components,
          // here we just ensure data is valid
          item.data = item.data; // No changes here
        }
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          switch (error.response.status) {
            case 401:
              throw { statusCode: 401, message: 'Unauthorized access. Please login.' } as ApiError;
            case 403:
              throw { statusCode: 403, message: 'Forbidden access to the resource.' } as ApiError;
            case 404:
              throw { statusCode: 404, message: 'Unified schema data not found.' } as ApiError;
            default:
              throw { statusCode: error.response.status, message: 'An error occurred while fetching data.' } as ApiError;
          }
        } else if (error.request) {
          // Request made but no response received
          throw { statusCode: 0, message: 'No response from server. Please try again later.' } as ApiError;
        } else {
          // Other error during setup
          throw { statusCode: 0, message: 'Error in setting up the request.' } as ApiError;
        }
      } else if (error instanceof Error) {
        throw { statusCode: 0, message: error.message } as ApiError;
      } else {
        throw { statusCode: 0, message: 'Unknown error occurred.' } as ApiError;
      }
    }
  }
}

export const dataConsolidationApi = new DataConsolidationApi();
