import './styles.css';

import debounce from 'lodash.debounce';
import { error, info } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';

import { fetchCountries } from './fetchCountries.js';

const input = document.querySelector('#search-box');
const results = document.querySelector('#results');

input.addEventListener('input', debounce(onSearch, 500));

async function onSearch(e) {
  const q = e.target.value.trim();
  clear();

  if (!q) return;

  try {
    const countries = await fetchCountries(q);

    if (countries.length === 0) {
        error({ text: 'країну не знайдено', delay: 2000 });
        return;
    }

    if (countries.length > 10) {
        error({ text: 'введiть бiльш схожий запрос', delay: 2000 });
        return;
    }

    if (countries.length >= 2 && countries.length <= 10) {
        renderList(countries);
        info({ text: `знайдено країн: ${countries.length}`, delay: 1200 });
        return;
    }

    renderCard(countries[0]);

  } catch (err) {
    console.error(err);
    error({ text: 'помилка', delay: 2000 });
  }
}

function clear() {
  results.innerHTML = '';
}

function renderList(arr) {
  const html = `
    <ul class="country-list">
      ${arr.map(c => `<li>🇺🇳 ${escapeHtml(c.name)}</li>`).join('')}
    </ul>`;
  results.innerHTML = html;
}

function renderCard(c) {
  const langs = Array.isArray(c.languages) ? c.languages.map(l => l.name).join(', ') : '—';
  const html = `
    <article class="country-card">
      <header>
        <img class="country-flag" src="${c.flag}" alt="Flag of ${escapeHtml(c.name)}" />
        <h2>${escapeHtml(c.name)}</h2>
      </header>
      <section class="country-meta">
        <p><strong>столиця:</strong> ${escapeHtml(c.capital || '—')}</p>
        <p><strong>населення:</strong> ${Number(c.population || 0).toLocaleString('ru-RU')}</p>
        <p><strong>мови:</strong> ${escapeHtml(langs)}</p>
      </section>
    </article>`;
  results.innerHTML = html;
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}