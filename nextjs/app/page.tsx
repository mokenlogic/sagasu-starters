import { ExitOffer } from './components/ExitOffer'

export default function Home() {
  return (
    <main>
      <h1>Sagasu Next.js starter</h1>
      <p>
        This page loads the Sagasu probe, sends this visit through <code>/api/sagasu-proxy</code>, and shows the
        probabilities it gets back. Browse to <a href="/second">a second page</a> and come back to see them change.
      </p>
      <ExitOffer />
    </main>
  )
}
