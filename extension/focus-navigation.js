export function focusPageKey(url) {
  if (url.hostname === 'youtube.com' || url.hostname.endsWith('.youtube.com')) {
    if (url.pathname === '/watch')
      return '/watch?v=' + (url.searchParams.get('v') || '');
    if (url.pathname === '/results')
      return (
        '/results?search_query=' + (url.searchParams.get('search_query') || '')
      );
    return url.pathname;
  }
  return url.pathname + url.search;
}
