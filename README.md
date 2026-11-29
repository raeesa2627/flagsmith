# ResumeRadar: a Flagsmith A/B test

Built for the WeMakeDevs x Flagsmith **Toggle Wars** hackathon, **Track 1 (Test Something Real)**.

- **Live app:** https://flagsmith-drab.vercel.app/ and https://flagsmith-drab.vercel.app/?simulate=1


> **Note:** ResumeRadar is a test page, not a real resume analyser. The "Analyze my resume" button sends a conversion event to Flagsmith, and that click is what the experiment measures. Most of the traffic in the experiment (500 visitors) is **simulated**; the rest comes from a few real visits to the live site.

## Problem
A landing page has one job: get people to click the main button. Which headline does that better?

## Hypothesis
A pain-focused headline gets more clicks on "Analyze my resume" than a feature-focused one.

| Version | Headline |
|---|---|
| Control | Get your ATS score in 10 seconds |
| Variant B | Find out why recruiters are rejecting your resume |

- **Flag:** multivariate flag `landing_headline` (the headline text comes from the flag)
- **Metric:** conversion event `analyze_clicked` (occurrence per visitor)
- **Split:** 50/50 across 100% of visitors, with a stable per-visitor identity

## Result (Flagsmith Experimentation)
| | |
|---|---|
| Users enrolled | 504 |
| Winning variation | variant_b |
| Chance to be best | 95% |
| Lift vs control | +144.1% |

Most of the traffic is simulated (clicks were generated with a higher chance for variant B), so treat this as a working demonstration of the experiment loop, not evidence about real users.

![Experiment results](result.jpg)

## How Flagsmith is used
1. `flagsmith.init({ environmentID, enableEvents: true })`, then `identify(visitorId)`.
2. `flagsmith.getExperimentFlag('landing_headline')` serves the version and records the exposure.
3. `flagsmith.trackEvent('analyze_clicked')` records the conversion when the button is clicked.
4. Flagsmith Experimentation reports each version's win probability, and the winner can then be rolled out with the same flag.

The flag, metric and experiment were created with the Flagsmith CLI and API.

## Run it
```bash
npm install
cp .env.example .env     # then paste your client-side environment key
npm run dev
```
Open the local address Vite prints (usually http://localhost:5173). To generate simulated traffic, add `/?simulate=1` to that address and click **Run simulation**.
