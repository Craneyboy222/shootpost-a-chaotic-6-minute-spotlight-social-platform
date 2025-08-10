import React, { useState } from 'react';
import TimePicker from 'react-time-picker';

const TimePickerComponent: React.FC = () => {
  const [time, setTime] = useState('10:00');

  return (
    <TimePicker
      onChange={setTime}
      value={time}
      className="w-full"
      aria-label="Time picker"
    />
  );
};

export default TimePickerComponent;