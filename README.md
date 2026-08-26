# PulseCheck

PulseCheck is a small browser-side website health monitor.

The idea is simple: enter a website, check its response time, and give it a visual "pulse" based on how quickly the browser receives a response.

## Features

- Website response-time checker
- 0–100 health score
- Online/offline detection
- Live response information
- Activity log
- Dark custom interface
- Responsive mobile layout
- No frameworks or website builders

## How to use

1. Open the website.
2. Enter a domain such as `example.com`.
3. Click **Check pulse**.
4. PulseCheck measures the browser request time.
5. A health score and activity entry are displayed.

## Development

The project was built using plain HTML, CSS and JavaScript.

I intentionally avoided frameworks because the goal was to understand and build the interface and functionality myself.

The dashboard uses the browser's Fetch API and Performance API to collect information during the session.

### Devlog

#### Day 1 — Interface

Created the first dashboard layout and designed the visual style around a website "heartbeat" concept.

#### Day 2 — Pulse checker

Added the URL input and browser-side request timing.

#### Day 3 — Health score

Added a simple score based on response time and connected it to the progress bar.

#### Day 4 — Browser information

Added online/offline detection and a small activity log.

#### Day 5 — Responsive design

Adjusted the dashboard for phones and smaller screens.

## Important limitation

Because this is a browser-only project, the browser's cross-origin security rules prevent it from reading another website's response body.

The project therefore uses a `no-cors` request as a basic reachability and timing signal.

It is not intended to replace professional server-side uptime monitoring.

## Deployment

This is a static website and does not require a build step.

It can be deployed using Vercel, Netlify, GitHub Pages or another static hosting service.

## Project structure

```text
pulsecheck/
├── index.html
├── style.css
├── script.js
└── README.md
## USE OF AI
This project contains the use of AI in the JavaScript file as i was having doubts and confusion in it so made the JavaScriptfrom line 69 to line 118 by AI. 
