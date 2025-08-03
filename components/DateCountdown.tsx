"use client";

import { useState } from "react";
import { useCountdown } from "full-countdown-nextjs";
import { ClientOnly } from "./ClientOnly";

export function DateCountdown() {
  const [targetDate, setTargetDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7); // Default to 7 days from now
    return date;
  });

  const dateCountdown = useCountdown({
    targetDate: targetDate,
    autoStart: true,
  });

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value);
    if (!isNaN(newDate.getTime())) {
      setTargetDate(newDate);
    }
  };

  return (
    <div className="countdown-example">
      <h3>Countdown to Target Date</h3>
      <div style={{ margin: "1.5rem 0" }}>
        <p>Set target date:</p>
        <input
          type="datetime-local"
          onChange={handleDateChange}
          defaultValue={targetDate.toISOString().slice(0, 16)}
          style={{
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "var(--border-radius)",
            marginTop: "0.5rem",
            marginBottom: "1rem",
            width: "100%",
            maxWidth: "300px",
          }}
        />
        <p>Time until target date:</p>
        <ClientOnly>
          <p
            style={{ fontSize: "1.2rem", fontWeight: "bold", margin: "10px 0" }}
          >
            {dateCountdown.formatted.verbose}
          </p>
        </ClientOnly>
      </div>

      <div className="code-block">
        <pre>{`import { useCountdown } from "full-countdown-nextjs";

function EventCountdown() {
  const eventDate = new Date("2025-12-31T23:59:59");

  const countdown = useCountdown({
    targetDate: eventDate,
    autoStart: true,
  });

  return (
    <div>
      <h2>New Year's Countdown</h2>
      <p>{countdown.formatted.verbose}</p>
    </div>
  );
}`}</pre>
      </div>
    </div>
  );
}
