import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import SummerNoticePage from './components/SummerNoticePage'

type Route = 'home' | 'summer-notice'

export function routeFromHash(hash: string): Route {
  return hash === '#/summer-notice' ? 'summer-notice' : 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash))

  useEffect(() => {
    const handleHashChange = () => setRoute(routeFromHash(window.location.hash))
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <main className="min-h-screen bg-[#f0f0f0]">
      {route === 'summer-notice' ? <SummerNoticePage /> : <Hero />}
    </main>
  )
}
