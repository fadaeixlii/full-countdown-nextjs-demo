"use client";

import { useState } from "react";
import { useCountdown } from "full-countdown-nextjs";
import { ClientOnly } from "./ClientOnly";

// Define language options
const languages = {
  spanish: {
    name: "Spanish",
    labels: {
      seconds: "segundos",
      minutes: "minutos",
      hours: "horas",
      days: "días",
      weeks: "semanas",
      months: "meses",
      years: "años",
      secondsShort: "s",
      minutesShort: "m",
      hoursShort: "h",
      daysShort: "d",
      weeksShort: "sem",
      monthsShort: "mes",
      yearsShort: "a",
    },
  },
  french: {
    name: "French",
    labels: {
      seconds: "secondes",
      minutes: "minutes",
      hours: "heures",
      days: "jours",
      weeks: "semaines",
      months: "mois",
      years: "années",
      secondsShort: "s",
      minutesShort: "m",
      hoursShort: "h",
      daysShort: "j",
      weeksShort: "sem",
      monthsShort: "mois",
      yearsShort: "a",
    },
  },
  german: {
    name: "German",
    labels: {
      seconds: "Sekunden",
      minutes: "Minuten",
      hours: "Stunden",
      days: "Tage",
      weeks: "Wochen",
      months: "Monate",
      years: "Jahre",
      secondsShort: "s",
      minutesShort: "m",
      hoursShort: "h",
      daysShort: "t",
      weeksShort: "w",
      monthsShort: "mon",
      yearsShort: "j",
    },
  },
};

type LanguageKey = keyof typeof languages;

export function InternationalizedCountdown() {
  const [selectedLanguage, setSelectedLanguage] =
    useState<LanguageKey>("spanish");

  const countdown = useCountdown({
    initialValue: 3600, // 1 hour
    labels: languages[selectedLanguage].labels,
    autoStart: true,
  });

  return (
    <div className="countdown-example">
      <h3>Internationalized Countdown</h3>
      <div style={{ margin: "1.5rem 0" }}>
        <p>Select language:</p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "10px",
            marginBottom: "20px",
          }}
        >
          {(Object.keys(languages) as LanguageKey[]).map((lang) => (
            <button
              key={lang}
              className={`button ${selectedLanguage === lang ? "active" : ""}`}
              style={{
                opacity: selectedLanguage === lang ? 1 : 0.7,
                backgroundColor:
                  selectedLanguage === lang ? "#0070f3" : "#6c757d",
              }}
              onClick={() => setSelectedLanguage(lang)}
            >
              {languages[lang].name}
            </button>
          ))}
        </div>

        <p>{languages[selectedLanguage].name} formatted countdown:</p>
        <ClientOnly>
          <p
            style={{ fontSize: "1.2rem", fontWeight: "bold", margin: "10px 0" }}
          >
            {countdown.formatted.verbose}
          </p>
          <p style={{ margin: "10px 0" }}>
            Compact: {countdown.formatted.compact}
          </p>
        </ClientOnly>
      </div>

      <div className="code-block">
        <pre>{`import { useCountdown } from "full-countdown-nextjs";

function ${languages[selectedLanguage].name}Countdown() {
  const ${selectedLanguage}Labels = ${JSON.stringify(
          languages[selectedLanguage].labels,
          null,
          2
        )};

  const countdown = useCountdown({
    initialValue: 3600, // 1 hour
    labels: ${selectedLanguage}Labels,
    autoStart: true,
  });

  return (
    <div>
      <p>{countdown.formatted.verbose}</p>
      <p>{countdown.formatted.compact}</p>
    </div>
  );
}`}</pre>
      </div>
    </div>
  );
}
