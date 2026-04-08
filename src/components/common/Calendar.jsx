import { useState, useEffect } from 'react';
import { DAYS_OF_WEEK, MONTHS } from '../../utils/constants';
import { getMonthCalendar } from '../../utils/helpers';
import styles from './Calendar.module.css';

export function Calendar({ onDateSelect }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const calendar = getMonthCalendar(year, month);

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const handleSelectDate = (day) => {
    if (day) {
      onDateSelect?.(new Date(year, month, day));
    }
  };

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button onClick={handlePrevMonth} className={styles.navButton}>
          ←
        </button>
        <h3>
          {MONTHS[month]} {year}
        </h3>
        <button onClick={handleNextMonth} className={styles.navButton}>
          →
        </button>
      </div>

      <div className={styles.weekdays}>
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className={styles.weekday}>
            {day.slice(0, 3)}
          </div>
        ))}
      </div>

      <div className={styles.days}>
        {calendar.map((week, weekIdx) =>
          week.map((day, dayIdx) => (
            <button
              key={`${weekIdx}-${dayIdx}`}
              className={`${styles.day} ${
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
                  ? styles.today
                  : ''
              } ${!day ? styles.empty : ''}`}
              onClick={() => handleSelectDate(day)}
              disabled={!day}
            >
              {day}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
