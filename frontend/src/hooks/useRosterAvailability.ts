import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchRosterAvailability, assignDoctorAndRoom, Doctor, Room } from '../api/rosterApi';

interface UseRosterAvailabilityResult {
  doctors: Doctor[];
  rooms: Room[];
  loading: boolean;
  error: string | null;
  assignLoading: boolean;
  assignError: string | null;
  fetchRosterData: (date: string) => void;
  assign: (registrationId: string, doctorId: string, roomId: string) => Promise<boolean>;
}

export const useRosterAvailability = (initialDate: string): UseRosterAvailabilityResult => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [assignLoading, setAssignLoading] = useState<boolean>(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  const cancelTokenSource = useRef<AbortController | null>(null);

  const fetchRosterData = useCallback((date: string) => {
    if (cancelTokenSource.current) {
      cancelTokenSource.current.abort();
    }
    const controller = new AbortController();
    cancelTokenSource.current = controller;

    setLoading(true);
    setError(null);

    fetchRosterAvailability(date, undefined)
      .then((data) => {
        setDoctors(data.doctors);
        setRooms(data.rooms);
        setLoading(false);
      })
      .catch((e) => {
        if (e.message !== 'Request cancelled') {
          setError(e.message);
          setDoctors([]);
          setRooms([]);
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    fetchRosterData(initialDate);
    return () => {
      if (cancelTokenSource.current) {
        cancelTokenSource.current.abort();
      }
    };
  }, [initialDate, fetchRosterData]);

  const assign = useCallback(
    async (registrationId: string, doctorId: string, roomId: string): Promise<boolean> => {
      setAssignLoading(true);
      setAssignError(null);

      const controller = new AbortController();
      try {
        const resp = await assignDoctorAndRoom(registrationId, doctorId, roomId, controller.signal);
        setAssignLoading(false);
        return resp.success;
      } catch (err: any) {
        if (err.message !== 'Request aborted') {
          setAssignError(err.message);
          setAssignLoading(false);
          return false;
        }
        setAssignLoading(false);
        return false;
      }
    },
    []
  );

  return {
    doctors,
    rooms,
    loading,
    error,
    assignLoading,
    assignError,
    fetchRosterData,
    assign,
  };
};
