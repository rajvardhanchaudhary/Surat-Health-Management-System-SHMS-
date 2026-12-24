import React, { useMemo, useCallback } from 'react';
import { Doctor, Room } from '../api/rosterApi';

interface DoctorRoomSelectorProps {
  doctors: Doctor[];
  rooms: Room[];
  selectedDoctorId: string | null;
  selectedRoomId: string | null;
  onDoctorChange: (doctorId: string) => void;
  onRoomChange: (roomId: string) => void;
  disabled?: boolean;
}

export const DoctorRoomSelector: React.FC<DoctorRoomSelectorProps> = ({
  doctors,
  rooms,
  selectedDoctorId,
  selectedRoomId,
  onDoctorChange,
  onRoomChange,
  disabled = false,
}) => {
  const handleDoctorChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onDoctorChange(e.target.value);
    },
    [onDoctorChange]
  );

  const handleRoomChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onRoomChange(e.target.value);
    },
    [onRoomChange]
  );

  const doctorOptions = useMemo(
    () => doctors.map((doc) => ({ value: doc.id, label: `${doc.name} (${doc.specialization})` })),
    [doctors]
  );

  const roomOptions = useMemo(
    () => rooms.map((room) => ({ value: room.id, label: room.floor ? `${room.name} - Floor ${room.floor}` : room.name })),
    [rooms]
  );

  return (
    <div>
      <div>
        <label htmlFor="doctor-select">Assign Doctor</label>
        <select
          id="doctor-select"
          value={selectedDoctorId ?? ''}
          onChange={handleDoctorChange}
          disabled={disabled || doctorOptions.length === 0}
          aria-label="Select doctor"
        >
          <option value="" disabled>
            -- Select a Doctor --
          </option>
          {doctorOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="room-select">Assign Room</label>
        <select
          id="room-select"
          value={selectedRoomId ?? ''}
          onChange={handleRoomChange}
          disabled={disabled || roomOptions.length === 0}
          aria-label="Select room"
        >
          <option value="" disabled>
            -- Select a Room --
          </option>
          {roomOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
