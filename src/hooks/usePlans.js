import { useEffect, useState } from 'react'
import { api } from '../services/api'

let cache = null

/** Catálogo de membresías desde el servidor (precio oficial). */
export default function usePlans() {
  const [state, setState] = useState(
    cache ? { ...cache, loading: false, error: null } : { plans: [], currency: 'USD', loading: true, error: null },
  )

  useEffect(() => {
    if (cache) return undefined
    let alive = true
    api
      .get('/membership/plans')
      .then((data) => {
        cache = { plans: data.plans, currency: data.currency }
        if (alive) setState({ ...cache, loading: false, error: null })
      })
      .catch((e) => alive && setState((s) => ({ ...s, loading: false, error: e.message })))
    return () => {
      alive = false
    }
  }, [])

  return state
}
