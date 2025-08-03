"use client";

import { useState, useEffect } from "react";
import { useCountdown } from "full-countdown-nextjs";
import { ClientOnly } from "./ClientOnly";

export function EventCountdown() {
  const [events, setEvents] = useState([
    { name: "New Year's Eve", date: new Date("2025-12-31T23:59:59") },
    { name: "Christmas", date: new Date("2025-12-25T00:00:00") },
    { name: "Halloween", date: new Date("2025-10-31T00:00:00") },
    { name: "Valentine's Day", date: new Date("2026-02-14T00:00:00") },
  ]);

  const [selectedEvent, setSelectedEvent] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);

  const countdown = useCountdown({
    targetDate: events[selectedEvent].date,
    autoStart: true,
  });

  // Calculate total duration and progress when event changes
  useEffect(() => {
    const now = new Date();
    const total = events[selectedEvent].date.getTime() - now.getTime();
    setTotalDuration(total > 0 ? total / 1000 : 0);
  }, [selectedEvent, events]);

  // Calculate progress percentage
  const progressPercent =
    totalDuration > 0
      ? 100 - (countdown.values.total / totalDuration) * 100
      : 0;

  return (
    <div className="countdown-example">
      <h3>Event Countdown with Progress</h3>
      <div style={{ margin: "1.5rem 0" }}>
        <p>Select an event:</p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "10px",
            marginBottom: "20px",
          }}
        >
          {events.map((event, index) => (
            <button
              key={event.name}
              className={`button ${selectedEvent === index ? "active" : ""}`}
              style={{
                opacity: selectedEvent === index ? 1 : 0.7,
                backgroundColor:
                  selectedEvent === index ? "#0070f3" : "#6c757d",
              }}
              onClick={() => setSelectedEvent(index)}
            >
              {event.name}
            </button>
          ))}
        </div>

        <ClientOnly>
          <div>
            <p
              style={{
                fontSize: "1.2rem",
                fontWeight: "bold",
                margin: "10px 0",
              }}
            >
              {events[selectedEvent].name}: {countdown.formatted.verbose}
            </p>

            {/* Progress bar */}
            <div
              style={{
                width: "100%",
                height: "20px",
                backgroundColor: "#e9ecef",
                borderRadius: "10px",
                overflow: "hidden",
                marginTop: "15px",
                marginBottom: "15px",
              }}
            >
              <div
                style={{
                  width: `${progressPercent}%`,
                  height: "100%",
                  backgroundColor: "#0070f3",
                  borderRadius: "10px",
                  transition: "width 1s ease-in-out",
                }}
              />
            </div>
            <p style={{ fontSize: "0.9rem", color: "#666" }}>
              {progressPercent.toFixed(1)}% of the wait is over
            </p>

            <div style={{ marginTop: "20px" }}>
              <p>
                <strong>Days remaining:</strong> {countdown.values.days}
              </p>
              <p>
                <strong>Hours remaining:</strong> {countdown.values.hours}
              </p>
              <p>
                <strong>Minutes remaining:</strong> {countdown.values.minutes}
              </p>
              <p>
                <strong>Seconds remaining:</strong> {countdown.values.seconds}
              </p>
            </div>
          </div>
        </ClientOnly>
      </div>

      <div className="code-block">
        <pre>{`import { useCountdown } from "full-countdown-nextjs";

function EventProgressCountdown() {
  // Set your event date
  const eventDate = new Date("${events[selectedEvent].date.toISOString()}");
  const eventName = "${events[selectedEvent].name}";
  
  // Calculate total duration once
  const totalDuration = React.useMemo(() => {
    const now = new Date();
    return (eventDate.getTime() - now.getTime()) / 1000;
  }, [eventDate]);
  
  const countdown = useCountdown({
    targetDate: eventDate,
    autoStart: true,
  });
  
  // Calculate progress percentage
  const progressPercent = totalDuration > 0 
    ? 100 - ((countdown.timeLeft.total / totalDuration) * 100) 
    : 0;
    
  return (
    <div>
      <h2>{eventName} Countdown</h2>
      <p>{countdown.formatted.verbose}</p>
      
      {/* Progress bar */}
      <div style={{ 
        width: '100%', 
        height: '20px', 
        backgroundColor: '#e9ecef', 
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        <div style={{ 
          width: \`\${progressPercent}%\`, 
          height: '100%', 
          backgroundColor: '#0070f3',
          borderRadius: '10px'
        }} />
      </div>
      <p>{progressPercent.toFixed(1)}% of the wait is over</p>
    </div>
  );
}`}</pre>
      </div>
    </div>
  );
}
