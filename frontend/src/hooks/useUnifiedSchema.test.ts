import { renderHook, act } from '@testing-library/react-hooks';
import { useUnifiedSchema } from './useUnifiedSchema';
import { dataConsolidationApi } from '../api/dataConsolidationApi';

jest.mock('../api/dataConsolidationApi');

describe('useUnifiedSchema', () => {
  const mockedApi = dataConsolidationApi as jest.Mocked<typeof dataConsolidationApi>;

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('fetches data successfully', async () => {
    const mockData = [
      { id: '1', patientId: 'p1', recordType: 'type1', data: { key: 'value' }, sourceSystem: 'sys1', lastUpdated: '2023-01-01T00:00:00Z' },
    ];

    mockedApi.getUnifiedSchema.mockResolvedValueOnce(mockData);

    const { result, waitForNextUpdate } = renderHook(() => useUnifiedSchema());

    act(() => {
      result.current.refetch();
    });

    expect(result.current.loading).toBe(true);

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(result.current.hasData).toBe(true);
  });

  it('handles error correctly', async () => {
    mockedApi.getUnifiedSchema.mockRejectedValueOnce({ statusCode: 500, message: 'Internal Server Error' });

    const { result, waitForNextUpdate } = renderHook(() => useUnifiedSchema());

    act(() => {
      result.current.refetch();
    });

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe('Internal Server Error');
    expect(result.current.hasData).toBe(false);
  });

  it('shows no data message when data is empty', async () => {
    mockedApi.getUnifiedSchema.mockResolvedValueOnce([]);

    const { result, waitForNextUpdate } = renderHook(() => useUnifiedSchema());

    act(() => {
      result.current.refetch();
    });

    await waitForNextUpdate();

    expect(result.current.data).toEqual([]);
    expect(result.current.hasData).toBe(false);
  });

  it('cancels fetch properly on unmount', async () => {
    const abortSpy = jest.spyOn(AbortController.prototype, 'abort');

    mockedApi.getUnifiedSchema.mockImplementation(() => new Promise(() => {}));

    const { unmount } = renderHook(() => useUnifiedSchema());

    act(() => {
      // trigger fetch
      unmount();
    });

    expect(abortSpy).toHaveBeenCalled();

    abortSpy.mockRestore();
  });
});
