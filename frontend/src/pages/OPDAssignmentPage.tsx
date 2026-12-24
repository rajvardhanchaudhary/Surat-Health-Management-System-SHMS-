import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRosterAvailability } from '../hooks/useRosterAvailability';
import { DoctorRoomSelector } from '../components/DoctorRoomSelector';
import { useParams, useNavigate } from 'react-router-dom';

interface RouteParams {
  registrationId: string;
}

const todayISO = new Date().toISOString().split('T')[0];

export const OPDAssignmentPage: React.FC = () => {
  const { registrationId } = useParams<RouteParams>();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<string>(todayISO);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const {
    doctors,
    rooms,
    loading,
    error,
    assignLoading,
    assignError,
    fetchRosterData,
    assign,
  } = useRosterAvailability(selectedDate);

  // Reset selected doctor/room when doctors or rooms change
  useEffect(() => {
    setSelectedDoctorId(null);
    setSelectedRoomId(null);
  }, [doctors, rooms]);

  // Handle date change and refetch roster
  const handleDateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  }, []);

  // Handle assignment submission
  const handleAssign = useCallback(async () => {
    if (!registrationId || !selectedDoctorId || !selectedRoomId) {
      return;
    }

    const success = await assign(registrationId, selectedDoctorId, selectedRoomId);
    if (success) {
      alert('Doctor and room assigned successfully.');
      // Navigate back or to another page if needed
      navigate(-1);
    }
  }, [registrationId, selectedDoctorId, selectedRoomId, assign, navigate]);

  const isAssignDisabled = useMemo(
    () => assignLoading || !selectedDoctorId || !selectedRoomId || loading || !!error,
    [assignLoading, selectedDoctorId, selectedRoomId, loading, error]
  );

  if (!registrationId) {
    return <p>Invalid registration. Missing registration ID.</p>;
  }

  return (
    <main>
      <h1>Assign OPD Doctor and Room</h1>

      <label htmlFor="date-select">Select Date</label>
      <input
        id="date-select"
        type="date"
        value={selectedDate}
        onChange={handleDateChange}
        max={todayISO}
      />

      {loading && <p>Loading roster availability...</p>}
      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <DoctorRoomSelector
          doctors={doctors}
          rooms={rooms}
          selectedDoctorId={selectedDoctorId}
          selectedRoomId={selectedRoomId}
          onDoctorChange={setSelectedDoctorId}
          onRoomChange={setSelectedRoomId}
          disabled={assignLoading}
        />
      )}

      {assignError && <p role="alert" style={{ color: 'red' }}>{assignError}</p>}

      <button onClick={handleAssign} disabled={isAssignDisabled} aria-disabled={isAssignDisabled}>
        {assignLoading ? 'Assigning...' : 'Assign Doctor and Room'}
      </button>
    </main>
  );
};
