const BASE = 'https://restcountries.com/v2/name';
const FIELDS = 'name,capital,population,flag,languages';

export async function fetchCountries(query) {
  const url = `${BASE}/${encodeURIComponent(query)}?fields=${FIELDS}`;
  const resp = await fetch(url);

  if (resp.status === 404) {
    return [];
  }
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status}`);
  }
  return resp.json();
}