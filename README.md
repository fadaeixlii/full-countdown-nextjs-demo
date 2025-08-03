# Full Countdown NextJS Demo

A comprehensive demo showcase for the [full-countdown-nextjs](https://www.npmjs.com/package/full-countdown-nextjs) package.

## Features

This demo demonstrates the various capabilities of the full-countdown-nextjs package:

- ⏱️ Normal countdown with seconds, minutes, hours, days, weeks, months, and years
- 📅 Date-based countdown (count down to a specific date)
- 🎛️ Complete timer controls: start, pause, stop, restart
- 📊 Multiple formatting options (standard, compact, verbose, custom)
- 🌐 Internationalization support for labels
- ⚡ Highly optimized with zero performance issues
- 📱 TypeScript support

## Getting Started

### Prerequisites

- Node.js 14.6.0 or newer
- npm or yarn

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploying to Vercel

### Option 1: One-Click Deploy

The easiest way to deploy this demo to Vercel is by clicking the button below:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/fadaeixlii/full-countdown-nextjs-demo)

### Option 2: Manual Deployment

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Import your project to Vercel:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New" > "Project"
   - Select your Git repository
   - Vercel will automatically detect it's a Next.js project
   - Click "Deploy"

### Option 3: Using Vercel CLI

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Navigate to your project directory and run:

```bash
vercel
```

3. Follow the prompts to deploy your project

## Basic Usage Examples

### Simple Countdown Timer

```jsx
import { useCountdown } from "full-countdown-nextjs";

function MyComponent() {
  const countdown = useCountdown({
    initialValue: 60, // 60 seconds
    autoStart: true,
  });

  return (
    <div>
      <p>Time remaining: {countdown.formatted.standard}</p>
      <button onClick={countdown.pause}>Pause</button>
      <button onClick={countdown.start}>Start</button>
      <button onClick={countdown.restart}>Restart</button>
    </div>
  );
}
```

### Date-based Countdown

```jsx
import { useCountdown } from "full-countdown-nextjs";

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
}
```

### Custom Formatting

```jsx
import { useCountdown } from "full-countdown-nextjs";

function CustomFormattedCountdown() {
  const countdown = useCountdown({
    initialValue: 3661, // 1 hour, 1 minute, 1 second
    autoStart: true,
  });

  return (
    <div>
      <p>Standard: {countdown.formatted.standard}</p> {/* 01:01:01 */}
      <p>Compact: {countdown.formatted.compact}</p> {/* 1h 1m 1s */}
      <p>Verbose: {countdown.formatted.verbose}</p>{" "}
      {/* 1 hour, 1 minute, and 1 second */}
      <p>
        Custom: {countdown.formatted.custom("%H hours, %m minutes, %s seconds")}
      </p>
      <p>Custom with days: {countdown.formatted.custom("%D days %H:%m:%s")}</p>
    </div>
  );
}
```

## Learn More

- [Full Countdown NextJS Package](https://www.npmjs.com/package/full-countdown-nextjs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Platform](https://vercel.com/docs)
