export function getUrlParams() {
  const searchParams = new URLSearchParams(window.location.search);
  const result = {
    page: '',
    filters: {}
  };

  for (const [key, value] of searchParams.entries()) {
    if (key === 'page') {
      result.page = value;
    } else if (key.startsWith('filters[')) {
        result.filters[key] = value;
    }
  }
  return result;
}