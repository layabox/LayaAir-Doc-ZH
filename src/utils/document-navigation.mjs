/**
 * @param {AbortSignal} signal
 * @param {Element | null | undefined} link
 */
export function showDocumentLoading(signal, link) {
  if (signal.aborted) return () => {};
  const main = document.querySelector('main');
  const busy = main?.getAttribute('aria-busy');
  const status = document.createElement('div');
  status.className = 'document-navigation-status';
  status.setAttribute('role', 'status');
  document.querySelector('header.header, .api-header')?.append(status);
  link?.setAttribute('data-document-pending', '');
  main?.setAttribute('aria-busy', 'true');

  const timer = setTimeout(() => {
    status.textContent = document.documentElement.lang.startsWith('en') ? 'Loading…' : '正在加载…';
  }, 120);

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    status.remove();
    link?.removeAttribute('data-document-pending');
    if (busy == null) main?.removeAttribute('aria-busy');
    else main?.setAttribute('aria-busy', busy);
    signal.removeEventListener('abort', finish);
    window.removeEventListener('pagehide', finish);
  }

  // Astro and the Navigation API abort the previous request on a new navigation.
  signal.addEventListener('abort', finish, { once: true });
  window.addEventListener('pagehide', finish, { once: true });
  return finish;
}
