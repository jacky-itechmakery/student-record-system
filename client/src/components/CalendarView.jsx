import React, { useState } from 'react';
import { Clock, ChevronLeft, ChevronRight, User, Calendar as CalendarIcon } from 'lucide-react';

const CalendarView = ({ students, onViewProfile }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 3)); // Starting with the current date from metadata

  const daysInWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Hours for the vertical axis
  const timeSlots = [];
  for (let i = 8; i <= 21; i++) {
    timeSlots.push(`${i}:00`);
  }

  // Get Monday of the current week
  const getStartOfWeek = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Sunday
    return new Date(d.setDate(diff));
  };

  const startOfWeek = getStartOfWeek(currentDate);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  const weekDates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    weekDates.push(d);
  }

  const navigateWeek = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + direction * 7);
    setCurrentDate(newDate);
  };

  const formatDate = (date) => {
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  const parseTime = (timeStr) => {
    if (!timeStr) return null;
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return null;
    let [, hours, minutes, modifier] = match;
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);
    if (modifier.toUpperCase() === 'PM' && hours !== 12) hours += 12;
    if (modifier.toUpperCase() === 'AM' && hours === 12) hours = 0;
    return hours + (minutes / 60);
  };

  return (
    <div className="calendar-container" style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* Calendar Header with Navigation */}
      <div className="calendar-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>
            {formatDate(startOfWeek)} — {formatDate(endOfWeek)}
          </h2>
          <div className="nav-buttons">
            <button className="btn btn-ghost p-2" onClick={() => navigateWeek(-1)}>
              <ChevronLeft size={20} />
            </button>
            <button className="btn btn-ghost px-4" onClick={() => setCurrentDate(new Date(2026, 0, 3))}>
              Today
            </button>
            <button className="btn btn-ghost p-2" onClick={() => navigateWeek(1)}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <CalendarIcon size={18} />
          <span style={{ fontWeight: 500 }}>{currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="calendar-wrapper">
        <div className="time-column">
          <div className="time-header-spacer"></div>
          {timeSlots.map(time => (
            <div key={time} className="time-slot-label">
              {time}
            </div>
          ))}
        </div>

        <div className="calendar-main-grid">
          {/* Day Headers */}
          {weekDates.map((date, index) => (
            <div key={index} className="day-column-header">
              <span className="day-name">{daysInWeek[index]}</span>
              <span className={`day-number ${date.toDateString() === new Date(2026, 0, 3).toDateString() ? 'today' : ''}`}>
                {date.getDate()}
              </span>
            </div>
          ))}

          {/* Grid Background Lines */}
          <div className="grid-lines-container">
            {timeSlots.map(time => (
              <div key={time} className="grid-hour-row"></div>
            ))}
          </div>

          {/* Events Layer */}
          <div className="events-layer">
            {students
              .filter(s => s.status === 'Active' && s.classDay !== 'Not Scheduled')
              .map(student => {
                const dayIndex = daysInWeek.indexOf(student.classDay);
                const timeValue = parseTime(student.classTime);

                if (dayIndex === -1 || timeValue === null || timeValue < 8 || timeValue > 21) return null;

                // Calculate position
                // Each hour row is 60px
                const top = (timeValue - 8) * 60;
                const left = (dayIndex * (100 / 7));

                return (
                  <div
                    key={student._id}
                    className="calendar-event-box"
                    style={{
                      top: `${top + 50}px`, // +50 to account for day header
                      left: `calc(${left}% + 4px)`,
                      width: `calc(${100 / 7}% - 8px)`,
                      height: '50px' // Default 1hr box
                    }}
                    onClick={() => onViewProfile(student)}
                  >
                    <div className="event-content">
                      <p className="event-time">{student.classTime}</p>
                      <p className="event-title">{student.name}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      <style>{`
        .calendar-container {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-radius: 1.5rem;
          padding: 1.5rem;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .calendar-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 0.5rem;
        }

        .nav-buttons {
          display: flex;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.25rem;
          border-radius: 0.75rem;
          border: 1px solid var(--glass-border);
        }

        .calendar-wrapper {
          display: flex;
          overflow-x: auto;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 1rem;
          border: 1px solid var(--glass-border);
          height: 700px;
          position: relative;
        }

        .time-column {
          width: 60px;
          flex-shrink: 0;
          border-right: 1px solid var(--glass-border);
          background: rgba(0, 0, 0, 0.3);
          z-index: 10;
        }

        .time-header-spacer {
          height: 50px;
          border-bottom: 1px solid var(--glass-border);
        }

        .time-slot-label {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: var(--text-muted);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .calendar-main-grid {
          flex: 1;
          min-width: 800px;
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          position: relative;
        }

        .day-column-header {
          height: 50px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-right: 1px solid var(--glass-border);
          border-bottom: 1px solid var(--glass-border);
          background: rgba(255, 255, 255, 0.02);
        }

        .day-name {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .day-number {
          font-size: 1rem;
          font-weight: 700;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .day-number.today {
          background: var(--primary);
          color: white;
        }

        .grid-lines-container {
          position: absolute;
          top: 50px;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .grid-hour-row {
          height: 60px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          border-right: 1px solid var(--glass-border);
        }

        .events-layer {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .calendar-event-box {
          position: absolute;
          background: var(--primary);
          border-radius: 0.5rem;
          padding: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          z-index: 5;
        }

        .calendar-event-box:hover {
          transform: scale(1.02);
          box-shadow: 0 8px 24px rgba(99, 102, 241, 0.4);
          z-index: 20;
          border-color: white;
        }

        .event-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .event-time {
          font-size: 0.65rem;
          font-weight: 600;
          opacity: 0.9;
          margin-bottom: 2px;
        }

        .event-title {
          font-size: 0.8rem;
          font-weight: 700;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Scrollbar styling */
        .calendar-wrapper::-webkit-scrollbar {
          height: 8px;
          width: 8px;
        }
        .calendar-wrapper::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        .calendar-wrapper::-webkit-scrollbar-thumb {
          background: var(--glass-border);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default CalendarView;
