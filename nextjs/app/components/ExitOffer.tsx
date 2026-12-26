'use client'

import { useEffect, useState } from 'react'

type Scores = Record<string, number>

// Example rule, not a recommendation: tune the thresholds against your own report in the Sagasu console.
const LEAVE_THRESHOLD = 0.6

export function ExitOffer() {
  const [scores, setScores] = useState<Scores | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Fires each time the probe receives scores. Filtered bots never trigger it.
    function onPredict(e: Event) {
      setScores((e as CustomEvent<{ scores: Scores }>).detail.scores)
    }
    window.addEventListener('sagasu:predict', onPredict)
    return () => window.removeEventListener('sagasu:predict', onPredict)
  }, [])

  const leave = scores?.will_leave_immediately
  const show = !dismissed && typeof leave === 'number' && leave >= LEAVE_THRESHOLD

  return (
    <section>
      <h2>Live scores for this visit</h2>
      {scores ? (
        <ul>
          {Object.entries(scores).map(([id, p]) => (
            <li key={id}>
              <code>{id}</code>: {(p * 100).toFixed(1)}%
            </li>
          ))}
        </ul>
      ) : (
        <p>Waiting for the first prediction…</p>
      )}
      {show && (
        <div role="dialog" style={{ border: '1px solid #999', padding: 16, marginTop: 16 }}>
          <p>Leaving so soon? Here is the guide most visitors read next.</p>
          <button
            onClick={() => {
              // Record your own outcome events so Sagasu can verify predictions against them.
              ;(window as unknown as { Sagasu?: { trackEvent: (name: string) => void } }).Sagasu?.trackEvent('exit_offer_dismissed')
              setDismissed(true)
            }}
          >
            Dismiss
          </button>
        </div>
      )}
    </section>
  )
}
