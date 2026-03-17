import { useEffect } from 'react'

const DEFAULT_REDIRECT_MESSAGE = 'Você será redirecionado em breve.'

export function useRedirectToast() {
  useEffect(() => {
    const redirectToast = document.getElementById('redirect-toast')
    const toastText = redirectToast?.querySelector<HTMLElement>('[data-toast-text]')
    const confirmButton = redirectToast?.querySelector<HTMLButtonElement>('[data-toast-confirm]')
    let toastTimeout: number | undefined
    let pendingLink: HTMLAnchorElement | null = null

    const hideToast = () => {
      redirectToast?.classList.remove('visible')
      pendingLink = null
    }

    const showRedirectToast = (message: string, anchor: HTMLAnchorElement) => {
      if (!redirectToast || !toastText || !confirmButton) return
      pendingLink = anchor
      toastText.textContent = message
      redirectToast.classList.add('visible')
      if (toastTimeout) window.clearTimeout(toastTimeout)
      toastTimeout = window.setTimeout(hideToast, 3000)
    }

    const handleConfirmClick = () => {
      const redirectTarget = pendingLink
      if (!redirectTarget) return
      const href = redirectTarget.href
      if (!href) return
      hideToast()
      if (redirectTarget.target && redirectTarget.target !== '_self') {
        window.open(href, redirectTarget.target)
      } else {
        window.location.assign(href)
      }
    }

    const redirectLinks = document.querySelectorAll<HTMLAnchorElement>('[data-redirect-message]')
    const handleRedirectClick = (event: MouseEvent) => {
      const anchor = event.currentTarget as HTMLAnchorElement
      event.preventDefault()
      showRedirectToast(anchor.dataset.redirectMessage || DEFAULT_REDIRECT_MESSAGE, anchor)
    }

    redirectLinks.forEach((link) => link.addEventListener('click', handleRedirectClick))
    confirmButton?.addEventListener('click', handleConfirmClick)

    return () => {
      redirectLinks.forEach((link) => link.removeEventListener('click', handleRedirectClick))
      confirmButton?.removeEventListener('click', handleConfirmClick)
      if (toastTimeout) window.clearTimeout(toastTimeout)
    }
  }, [])
}
