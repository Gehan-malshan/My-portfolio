const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN
const host = import.meta.env.PROD
  ? `${window.location.origin}/ingest`
  : import.meta.env.VITE_POSTHOG_HOST
let analytics: Promise<typeof import('posthog-js/dist/module.full.no-external').default | undefined> | undefined

export function initAnalytics() {
  if (!token || !host) return

  analytics = import('posthog-js/dist/module.full.no-external').then(({ default: posthog }) => {
    posthog.init(token, {
      api_host: host,
      asset_host: host,
      rewriteRequestPath: url => {
        if (url.pathname === '/ingest/i/v0/e/') {
          url.pathname = '/relay/collect'
        } else if (url.pathname === '/ingest/e/') {
          url.pathname = '/relay/collect-legacy'
        } else if (url.pathname === '/ingest/s/') {
          url.pathname = '/relay/record'
        }
        return url
      },
      defaults: '2026-08-30',
      capture_pageview: 'history_change',
      capture_pageleave: true,
      autocapture: true,
      disable_session_recording: false,
      session_recording: { maskAllInputs: true },
    })
    return posthog
  }).catch(error => {
    console.warn('PostHog could not be loaded', error)
    return undefined
  })
}

export function trackEvent(name: string, properties?: Record<string, string>) {
  void analytics?.then(posthog => posthog?.capture(name, properties))
}
