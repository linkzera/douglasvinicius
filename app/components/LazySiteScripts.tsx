'use client'

import dynamic from 'next/dynamic'

const SiteScripts = dynamic(() => import('./SiteScripts'), { ssr: false })

export default function LazySiteScripts() {
  return <SiteScripts />
}
