import { useEffect, useState } from 'react'
import { flagsmith, initFlagsmith, FLAG_NAME, CONVERSION_EVENT, CONTROL_HEADLINE } from './flagsmith.js'

const features = [
  'Scores your resume against the ATS rules recruiters actually use',
  'Flags missing keywords for the job you are applying to',
  'Shows exactly which lines to fix, in plain language',
]

export default function App() {
  const [headline, setHeadline] = useState(CONTROL_HEADLINE)
  const [ready, setReady] = useState(false)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        await initFlagsmith()
        // Evaluates the flag AND records the exposure in one call.
        const flag = flagsmith.getExperimentFlag(FLAG_NAME)
        if (alive && flag && flag.value) setHeadline(String(flag.value))
      } catch (err) {
        console.warn('Flagsmith unavailable, showing control headline.', err)
      } finally {
        if (alive) setReady(true)
      }
    })()
    const flush = () => {
      try { Promise.resolve(flagsmith.flushEvents()).catch(() => {}) } catch { /* ignore */ }
    }
    window.addEventListener('pagehide', flush)
    return () => { alive = false; window.removeEventListener('pagehide', flush) }
  }, [])

  function onAnalyze() {
    try {
      flagsmith.trackEvent(CONVERSION_EVENT) // the conversion the experiment measures
      Promise.resolve(flagsmith.flushEvents()).catch(() => {})
    } catch (err) {
      console.warn('Could not record event', err)
    }
    setClicked(true)
  }

  return (
    <main className="page">
      <header className="brand">ResumeRadar</header>
      <section className="hero">
        <div className="copy">
          <h1 className={ready ? 'in' : ''}>{headline}</h1>
          <p className="sub">Upload your resume and see how an applicant tracking system reads it before a human ever does.</p>
          <button className="cta" onClick={onAnalyze}>Analyze my resume</button>
          <p className="note" role="status">
            {clicked ? 'Thanks. This is a demo, so no resume was uploaded, but your click was recorded.' : 'Free. No sign-up needed.'}
          </p>
          <ul className="features">
            {features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
        <div className="sheet" aria-hidden="true">
          <div className="score"><span>ATS score</span><strong>72</strong></div>
          <div className="line w80" /><div className="line w55 hit" /><div className="line w90" />
          <div className="line w40" /><div className="line w70 hit" /><div className="line w85" />
          <div className="line w60" /><div className="line w75 miss" /><div className="line w50" />
          <div className="sweep" />
        </div>
      </section>
    </main>
  )
}
