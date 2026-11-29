import { useState } from 'react'
import { flagsmith, initFlagsmith, FLAG_NAME, CONVERSION_EVENT, CONTROL_HEADLINE } from './flagsmith.js'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const CONTROL_RATE = 0.08 // simulated click rate for the control headline
const VARIANT_RATE = 0.12 // simulated click rate for variant B

export default function Simulator() {
  const [total, setTotal] = useState(500)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(0)
  const [stats, setStats] = useState({})
  const [error, setError] = useState('')

  async function run() {
    setRunning(true); setError(''); setStats({}); setDone(0)
    const local = {}
    try {
      await initFlagsmith()
      const stamp = Date.now().toString(36)
      for (let i = 1; i <= total; i++) {
        await flagsmith.identify(`sim_${stamp}_${String(i).padStart(4, '0')}`)
        const flag = flagsmith.getExperimentFlag(FLAG_NAME) // records the exposure
        const isControl = flag?.variant ? flag.variant === 'control' : flag?.value === CONTROL_HEADLINE
        const key = flag?.variant || (isControl ? 'control' : 'variant')
        local[key] = local[key] || { visitors: 0, clicks: 0 }
        local[key].visitors += 1
        if (Math.random() < (isControl ? CONTROL_RATE : VARIANT_RATE)) {
          flagsmith.trackEvent(CONVERSION_EVENT)
          local[key].clicks += 1
        }
        if (i % 10 === 0) await flagsmith.flushEvents()
        setDone(i); setStats({ ...local })
        await sleep(30)
      }
      await flagsmith.flushEvents()
    } catch (err) {
      setError(String(err?.message || err))
    }
    setRunning(false)
  }

  return (
    <main className="page sim">
      <header className="brand">ResumeRadar · traffic simulator</header>
      <p className="sub">Simulates visitors for the <code>{FLAG_NAME}</code> experiment. Each visitor gets a unique identity, is exposed to a version, and may click. Traffic is simulated, not real.</p>
      <label className="field">Visitors
        <input type="number" min="10" max="2000" value={total} disabled={running} onChange={(e) => setTotal(Number(e.target.value))} />
      </label>
      <button className="cta" onClick={run} disabled={running}>{running ? `Running ${done}/${total}` : 'Run simulation'}</button>
      {error && <p className="err">{error}</p>}
      <table className="stats">
        <thead><tr><th>Version</th><th>Visitors</th><th>Clicks</th><th>Click rate</th></tr></thead>
        <tbody>
          {Object.entries(stats).map(([k, v]) => (
            <tr key={k}><td>{k}</td><td>{v.visitors}</td><td>{v.clicks}</td><td>{((v.clicks / v.visitors) * 100).toFixed(1)}%</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
