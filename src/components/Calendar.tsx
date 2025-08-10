import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const CalendarComponent: React.FC = () => {
  const [date, setDate] = useState(new Date());

  const onChange = (newDate: Date) => setDate(newDate);

  return <Calendar onChange={onChange} value={date} className="w-full" aria-label="Calendar" />;
};

export default CalendarComponent;