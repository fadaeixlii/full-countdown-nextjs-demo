"use client";

import { useState } from "react";
import { useCountdown } from "full-countdown-nextjs";
import { ClientOnly } from "./ClientOnly";

export function FormattedCountdown() {
  const [initialValue, setInitialValue] = useState(3661); // 1 hour, 1 minute, 1 second
  const [customFormat, setCustomFormat] = useState(
    "%H hours, %m minutes, %s seconds"
  );

  const countdown = useCountdown({
    initialValue: initialValue,
    autoStart: true,
  });

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setInitialValue(value);
      // Restart the countdown with the new value
      countdown.setTime(value);
      countdown.restart();
    }
  };

  return (
    <div className="countdown-example">
      <h3>Multiple Format Options</h3>
      <div style={{ margin: "1.5rem 0" }}>
        <p>Set countdown seconds:</p>
        <input
          type="number"
          value={initialValue}
          onChange={handleValueChange}
          min="1"
          style={{
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "var(--border-radius)",
            marginTop: "0.5rem",
            marginBottom: "1rem",
            width: "100%",
            maxWidth: "200px",
          }}
        />

        <p>Custom format template:</p>
        <input
          type="text"
          value={customFormat}
          onChange={(e) => setCustomFormat(e.target.value)}
          style={{
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "var(--border-radius)",
            marginTop: "0.5rem",
            marginBottom: "1rem",
            width: "100%",
            maxWidth: "400px",
          }}
        />

        <ClientOnly>
          <div
            style={{
              background: "#f5f5f5",
              padding: "1rem",
              borderRadius: "var(--border-radius)",
              marginBottom: "1.5rem",
            }}
          >
            <p>
              <strong>Standard:</strong> {countdown.formatted.standard}
            </p>
            <p>
              <strong>Compact:</strong> {countdown.formatted.compact}
            </p>
            <p>
              <strong>Verbose:</strong> {countdown.formatted.verbose}
            </p>
            <p>
              <strong>Custom:</strong>{" "}
              {countdown.formatted.custom(customFormat)}
            </p>
            <p>
              <strong>Custom with days:</strong>{" "}
              {countdown.formatted.custom("%D days %H:%m:%s")}
            </p>
          </div>

          <div>
            <p>
              <strong>Available placeholders:</strong>
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0.5rem 0" }}>
              <li>%Y - Years</li>
              <li>%M - Months</li>
              <li>%W - Weeks</li>
              <li>%D - Days</li>
              <li>%H - Hours (zero-padded)</li>
              <li>%m - Minutes (zero-padded)</li>
              <li>%s - Seconds (zero-padded)</li>
              <li>%t - Total seconds</li>
            </ul>
          </div>
        </ClientOnly>
      </div>

      <div className="code-block">
        <pre>{`import { useCountdown } from "full-countdown-nextjs";

function CustomFormattedCountdown() {
  const countdown = useCountdown({
    initialValue: ${initialValue}, // ${Math.floor(initialValue / 3600)} hour${
          initialValue >= 7200 ? "s" : ""
        }, ${Math.floor((initialValue % 3600) / 60)} minute${
          (initialValue % 3600) / 60 >= 2 ? "s" : ""
        }, ${initialValue % 60} second${initialValue % 60 !== 1 ? "s" : ""}
    autoStart: true,
  });

  return (
    <div>
      <p>Standard: {countdown.formatted.standard}</p> {/* HH:MM:SS */}
      <p>Compact: {countdown.formatted.compact}</p> {/* 1h 1m 1s */}
      <p>Verbose: {countdown.formatted.verbose}</p> {/* 1 hour, 1 minute, and 1 second */}
      <p>Custom: {countdown.formatted.custom("${customFormat}")}</p>
      <p>Custom with days: {countdown.formatted.custom("%D days %H:%m:%s")}</p>
    </div>
  );
}`}</pre>
      </div>
    </div>
  );
}
