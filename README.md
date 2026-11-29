# ResumeRadar: a Flagsmith A/B test

Built for the WeMakeDevs x Flagsmith **Toggle Wars** hackathon, Track 1 (Test Something Real).

## Problem
A landing page has one job: get people to click the main button. Which headline does that better?

## Hypothesis
A pain-focused headline gets more clicks on "Analyze my resume" than a feature-focused one.

| Version | Headline |
|---|---|
| Control | Get your ATS score in 10 seconds |
| Variant B | Find out why recruiters are rejecting your resume |

- **Flag:** multivariate flag `landing_headline` (the headline text comes from the flag)
- **Metric:** conversion event `analyze_clicked`
- **Split:** 50/50, with a stable per-visitor identity

## How Flagsmith is used
1. `flagsmith.init({ environmentID, enableEvents: true })`, then `identify(visitorId)`.
2. `flagsmith.getExperimentFlag('landing_headline')` serves the version and records the exposure.
3. `flagsmith.trackEvent('analyze_clicked')` records the conversion when the button is clicked.
4. Flagsmith Experimentation reports each version's win probability, and the winner is rolled out with the same flag.

## Run it
```bash
npm install
cp .env.example .env     # then paste your client-side environment key
npm run dev
```
Open http://localhost:5173. To generate simulated traffic, open http://localhost:5173/?simulate=1 and click **Run simulation**. The traffic is simulated, not real users.
