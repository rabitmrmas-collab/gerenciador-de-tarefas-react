import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar, Clock } from 'lucide-react';

const DateTimeWidget = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass-panel datetime-widget">
      <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <Clock size={24} /> Hoje
      </h2>
      <div className="time-display">
        {format(currentTime, 'HH:mm')}
      </div>
      <div className="date-display" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
        <Calendar size={18} />
        {format(currentTime, "EEEE, d 'de' MMMM", { locale: ptBR })}
      </div>
    </div>
  );
};

export default DateTimeWidget;
