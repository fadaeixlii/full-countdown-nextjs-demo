"use client";

import Link from "next/link";
import { BasicCountdown } from "../components/BasicCountdown";
import { DateCountdown } from "../components/DateCountdown";
import { InternationalizedCountdown } from "../components/InternationalizedCountdown";
import { FormattedCountdown } from "../components/FormattedCountdown";
import { EventCountdown } from "../components/EventCountdown";

export default function Home() {
  return (
    <main className="container">
      <header className="header">
        <h1>full-countdown-nextjs</h1>
        <p className="description">
          A comprehensive and highly optimized countdown timer hook for Next.js
          with TypeScript support
        </p>
        <div className="buttons">
          <Link
            href="https://www.npmjs.com/package/full-countdown-nextjs"
            className="button primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            NPM Package
          </Link>
          <Link
            href="https://github.com/fadaeixlii/full-countdown-nextjs"
            className="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
        </div>
      </header>

      <section className="features">
        <h2>Features</h2>
        <ul>
          <li>✅ Fully typed with TypeScript</li>
          <li>✅ Server-side rendering compatible</li>
          <li>✅ Multiple formatting options (standard, compact, verbose)</li>
          <li>✅ Custom format templates</li>
          <li>✅ Internationalization support</li>
          <li>✅ Event callbacks (onStart, onPause, onComplete, etc.)</li>
          <li>✅ Date-based countdowns</li>
          <li>✅ Time-based countdowns</li>
          <li>✅ Automatic cleanup on unmount</li>
          <li>✅ Zero dependencies</li>
        </ul>
      </section>

      <section className="installation">
        <h2>Installation</h2>
        <div className="code-block">
          <pre>npm install full-countdown-nextjs</pre>
        </div>
      </section>

      <section className="examples">
        <h2>Examples</h2>

        <BasicCountdown />

        <hr className="divider" />

        <DateCountdown />

        <hr className="divider" />

        <InternationalizedCountdown />

        <hr className="divider" />

        <FormattedCountdown />

        <hr className="divider" />

        <EventCountdown />
      </section>

      <footer className="footer">
        <p>
          Made with ❤️ for Next.js developers by fadaeixlii. Check out the{" "}
          <Link
            href="https://www.npmjs.com/package/full-countdown-nextjs"
            target="_blank"
            rel="noopener noreferrer"
          >
            full documentation
          </Link>
          .
        </p>
      </footer>
    </main>
  );
}
