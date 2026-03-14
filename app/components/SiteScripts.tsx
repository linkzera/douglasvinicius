'use client'

import { useCountersAndDurations } from '../hooks/site-scripts/useCountersAndDurations'
import { useLayoutScripts } from '../hooks/site-scripts/useLayoutScripts'
import { useRedirectToast } from '../hooks/site-scripts/useRedirectToast'

export default function SiteScripts() {
  useLayoutScripts()
  useRedirectToast()
  useCountersAndDurations()

  return null
}
