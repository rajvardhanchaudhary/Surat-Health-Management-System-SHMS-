import axios, { AxiosError, CancelTokenSource } from 'axios';

const baseUrl = process.env.REACT_APP_API_BASE_URL ?? '';

export interface FeeExemptionStatus {
  owesFees: boolean;
  exemptionReason?: string;
}

function isValidUuid(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

export class FeeExemptionApi {
  private static axiosInstance = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  static async getFeeExemptionStatus(patientId: string, cancelToken?: CancelTokenSource): Promise<FeeExemptionStatus> {
    if (!isValidUuid(patientId)) {
      throw new Error('Invalid patientId format.');
    }
    try {
      const response = await this.axiosInstance.get<FeeExemptionStatus>(`/payments/fee-exemption/${patientId}`, {
        cancelToken: cancelToken ? cancelToken.token : undefined
      });
      return response.data;
    } catch (error) {
      if (axios.isCancel(error)) {
        throw new Error('Request cancelled');
      }
      if ((error as AxiosError).response) {
        const status = (error as AxiosError).response?.status;
        if (status === 401) {
          throw new Error('Unauthorized access - please login');
        }
        if (status === 403) {
          throw new Error('Forbidden - you do not have permission');
        }
        if (status === 404) {
          throw new Error('Fee exemption status not found for the patient');
        }
        throw new Error('Failed to fetch fee exemption status');
      } else {
        throw new Error('Network error');
      }
    }
  }
}
