"use client";

import { useCountdown } from "full-countdown-nextjs";
import { ClientOnly } from "./ClientOnly";

export function BasicCountdown() {
  const countdown = useCountdown({
    initialValue: 60, // 60 seconds
    autoStart: true,
  });

  return (
    <div className="countdown-example">
      <h3>Simple Timer (60 seconds)</h3>
      <div style={{ margin: "1.5rem 0" }}>
        <ClientOnly>
          <p>Time remaining: {countdown.formatted.standard}</p>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button className="button" onClick={() => countdown.pause()}>
              Pause
            </button>
            <button className="button" onClick={() => countdown.start()}>
              Start
            </button>
            <button className="button" onClick={() => countdown.restart()}>
              Restart
            </button>
          </div>
        </ClientOnly>
      </div>

      <div className="code-block">
        <pre>{`import { useCountdown } from "full-countdown-nextjs";

function MyComponent() {
  const countdown = useCountdown({
    initialValue: 60, // 60 seconds
    autoStart: true,
  });

  return (
    <div>
      <p>Time remaining: {countdown.formatted.standard}</p>
      <button onClick={() => countdown.pause()}>Pause</button>
      <button onClick={() => countdown.start()}>Start</button>
      <button onClick={() => countdown.restart()}>Restart</button>
    </div>
  );
}`}</pre>
      </div>
    </div>
  );
}
