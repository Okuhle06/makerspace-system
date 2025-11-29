// src/pages/TimeSlots.jsx
import { useState } from 'react';
import TimeSlotButton from '../components/TimeSlotButton';
import Button from '../components/Button';
import ErrorMessage from '../components/ErrorMessage';

const mockTimeSlots = [
  { id: 1, time: '09:00 - 10:00', available: true },
  { id: 2, time: '10:00 - 11:00', available: false }, // unavailable slot
  { id: 3, time: '13:00 - 14:00', available: true },
  { id: 4, time: '14:00 - 15:00', available: true },
];

export default function TimeSlots() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [error, setError] = useState('');

  const handleSlotClick = (slot) => {
    if (!slot.available) {
      setError('This time slot is unavailable.');
      return;
    }

    if (selectedSlot && selectedSlot.id === slot.id) {
      setError('You have already selected this time slot.');
      return;
    }

    setError('');
    setSelectedSlot(slot);
  };

  const handleConfirm = () => {
    if (!selectedSlot) {
      setError('Please select a time slot before confirming.');
      return;
    }
    setError('');
    alert(`Time slot "${selectedSlot.time}" confirmed!`);
  };

  const handleBack = () => {
    alert('Back to previous page (implement navigation)');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Select a Time Slot</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {mockTimeSlots.map((slot) => (
          <TimeSlotButton
            key={slot.id}
            time={slot.time}
            selected={selectedSlot?.id === slot.id}
            disabled={!slot.available}
            onClick={() => handleSlotClick(slot)}
          />
        ))}
      </div>

      <ErrorMessage message={error} />

      <div className="flex justify-between mt-8">
        <Button label="Back" onClick={handleBack} variant="secondary" />
        <Button label="Confirm" onClick={handleConfirm} variant="primary" />
      </div>
    </div>
  );
}
