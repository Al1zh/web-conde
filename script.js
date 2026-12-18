// ==================== ДАННЫЕ ====================
const CURRENCY_LIST = [
  // Фиат
  { code: 'USD', name: 'Доллар США', type: 'fiat' },
  { code: 'EUR', name: 'Евро', type: 'fiat' },
  { code: 'GBP', name: 'Фунт стерлингов', type: 'fiat' },
  { code: 'JPY', name: 'Японская йена', type: 'fiat' },
  { code: 'CNY', name: 'Китайский юань', type: 'fiat' },
  { code: 'CHF', name: 'Швейцарский франк', type: 'fiat' },
  { code: 'CAD', name: 'Канадский доллар', type: 'fiat' },
  { code: 'AUD', name: 'Австралийский доллар', type: 'fiat' },
  { code: 'INR', name: 'Индийская рупия', type: 'fiat' },
  { code: 'BRL', name: 'Бразильский реал', type: 'fiat' },
  { code: 'RUB', name: 'Российский рубль', type: 'fiat' },
  { code: 'KRW', name: 'Южнокорейская вона', type: 'fiat' },
  { code: 'MXN', name: 'Мексиканское песо', type: 'fiat' },
  { code: 'SGD', name: 'Сингапурский доллар', type: 'fiat' },
  { code: 'HKD', name: 'Гонконгский доллар', type: 'fiat' },
  { code: 'NOK', name: 'Норвежская крона', type: 'fiat' },
  { code: 'SEK', name: 'Шведская крона', type: 'fiat' },
  { code: 'DKK', name: 'Датская крона', type: 'fiat' },
  { code: 'PLN', name: 'Польский злотый', type: 'fiat' },
  { code: 'TRY', name: 'Турецкая лира', type: 'fiat' },
  { code: 'ZAR', name: 'Южноафриканский рэнд', type: 'fiat' },
  { code: 'NZD', name: 'Новозеландский доллар', type: 'fiat' },
  { code: 'UAH', name: 'Украинская гривна', type: 'fiat' },
  { code: 'KZT', name: 'Казахстанский тенге', type: 'fiat' },
  { code: 'BYN', name: 'Белорусский рубль', type: 'fiat' },
  { code: 'KGS', name: 'Киргизский сом', type: 'fiat' },
  // Криптовалюты
  { code: 'BTC', name: 'Биткоин', type: 'crypto' },
  { code: 'ETH', name: 'Эфириум', type: 'crypto' },
  { code: 'USDT', name: 'Tether', type: 'crypto' },
  { code: 'BNB', name: 'BNB', type: 'crypto' },
  { code: 'SOL', name: 'Solana', type: 'crypto' },
  { code: 'XRP', name: 'XRP', type: 'crypto' },
  { code: 'ADA', name: 'Cardano', type: 'crypto' },
  { code: 'DOGE', name: 'Dogecoin', type: 'crypto' },
  { code: 'TON', name: 'Toncoin', type: 'crypto' },
  { code: 'TRX', name: 'TRON', type: 'crypto' },
  { code: 'LTC', name: 'Litecoin', type: 'crypto' },
  { code: 'DOT', name: 'Polkadot', type: 'crypto' },
  // Игровые валюты (курс = сколько USD стоит 1 единица)
  { code: 'ROBUX', name: 'Robux (покупка)', type: 'game', usdRate: 0.012475 },
  { code: 'ROBUX_DEVEX', name: 'Robux (DevEx)', type: 'game', usdRate: 0.0035 },
  { code: 'V_BUCKS', name: 'V-Bucks (Fortnite)', type: 'game', usdRate: 0.00799 },
  { code: 'MINECOINS', name: 'Minecoins (Minecraft)', type: 'game', usdRate: 0.00622 },
  { code: 'RL_CREDITS', name: 'Rocket League Credits', type: 'game', usdRate: 0.00998 },
  { code: 'APEX_COINS', name: 'Apex Coins', type: 'game', usdRate: 0.00999 },
  { code: 'VALORANT_POINTS', name: 'Valorant Points', type: 'game', usdRate: 0.0105 },
  { code: 'GENSHIN_CRYSTALS', name: 'Genshin Genesis Crystals', type: 'game', usdRate: 0.0165 },
];

const FRANKFURTER_SUPPORTED = new Set([
  'AUD', 'BGN', 'BRL', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'EUR', 'GBP',
  'HKD', 'HUF', 'IDR', 'ILS', 'INR', 'ISK', 'JPY', 'KRW', 'MXN', 'MYR',
  'NOK', 'NZD', 'PHP', 'PLN', 'RON', 'SEK', 'SGD', 'THB', 'TRY', 'USD', 'ZAR',
]);

// ==================== API, СОХРАНЕНИЕ И КЕШ ====================
const CURRENCY_API_BASES = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies',
  'https://latest.currency-api.pages.dev/v1/currencies',
];
const FRANKFURTER_API = 'https://api.frankfurter.app';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 минут

const STATE_KEY = 'universal_converter_state_v1';
const CACHE_KEY = 'universal_converter_cache_v1';

let currentChart = null;
let currentPeriod = 7;

// ==================== DOM ====================
const amountEl = document.getElementById('amount');
const fromSelect = document.getElementById('fromCurrency');
const toSelect = document.getElementById('toCurrency');
const swapBtn = document.getElementById('swapBtn');
const resultValue = document.getElementById('resultValue');
const resultRate = document.getElementById('resultRate');
const statusMsg = document.getElementById('statusMsg');
const chartCanvas = document.getElementById('rateChart');
const chartStatus = document.getElementById('chartStatus');
const periodTabs = document.getElementById('periodTabs');
const cacheBar = document.getElementById('cacheBar');
const cacheInfo = document.getElementById('cacheInfo');
const clearCacheBtn = document.getElementById('clearCacheBtn');
const fetchStockBtn = document.getElementById('fetchStockBtn');
const stockSymbolEl = document.getElementById('stockSymbol');
const stockInfoEl = document.getElementById('stockInfo');
const stockStatusEl = document.getElementById('stockStatus');

// ==================== LOCAL STORAGE: СОСТОЯНИЕ ====================
function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveState(patch = {}) {
  try {
    const next = {
      ...loadState(),
      amount: amountEl.value,
      from: fromSelect.value,
      to: toSelect.value,
      period: currentPeriod,
      stockSymbol: stockSymbolEl.value,
      ...patch,
    };
    localStorage.setItem(STATE_KEY, JSON.stringify(next));
  } catch (err) {
    console.warn('Не удалось сохранить состояние:', err);
  }
}

// ==================== LOCAL STORAGE: КЕШ КУРСОВ ====================
function loadCacheMap() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return new Map();
    const obj = JSON.parse(raw);
    const now = Date.now();
    const map = new Map();
    for (const [key, entry] of Object.entries(obj)) {
      if (entry && now - entry.ts <= CACHE_TTL_MS) {
        map.set(key, entry);
      }
    }
    return map;
  } catch {
    return new Map();
  }
}

const memoryCache = loadCacheMap();

function persistCache() {
  try {
    const obj = Object.fromEntries(memoryCache.entries());
    localStorage.setItem(CACHE_KEY, JSON.stringify(obj));
  } catch (err) {
    console.warn('Не удалось сохранить кеш:', err);
  }
}

function getCached(key) {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL_MS) {
    memoryCache.delete(key);
    persistCache();
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  memoryCache.set(key, { ts: Date.now(), data });
  persistCache();
  updateCacheBar();
}

function clearAllCache() {
  memoryCache.clear();
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(STATE_KEY);
  } catch {
    // игнорируем
  }
  updateCacheBar();
  convert();
}

function updateCacheBar() {
  if (!cacheBar || !cacheInfo) return;
  if (memoryCache.size === 0) {
    cacheBar.style.display = 'none';
    return;
  }
  cacheBar.style.display = 'block';
  cacheInfo.textContent = `В кеше записей: ${memoryCache.size} (TTL 10 мин)`;
}

// ==================== ИНИЦИАЛИЗАЦИЯ SELECT И ВОССТАНОВЛЕНИЕ ====================
function populateSelects() {
  const groups = { fiat: 'Фиатные валюты', crypto: 'Криптовалюты', game: 'Игровые валюты' };
  [fromSelect, toSelect].forEach(sel => {
    sel.innerHTML = '';
    for (const [type, label] of Object.entries(groups)) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = label;
      CURRENCY_LIST.filter(c => c.type === type).forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.code;
        opt.textContent = `${c.code} — ${c.name}`;
        optgroup.appendChild(opt);
      });
      sel.appendChild(optgroup);
    }
  });
}

function renderStockQuote(quote, savedTime = null) {
  document.getElementById('stockPrice').textContent = `${quote.price.toFixed(2)} ${quote.currency}`;
  const changeEl = document.getElementById('stockChange');
  changeEl.textContent = `${quote.changePercent >= 0 ? '+' : ''}${quote.changePercent.toFixed(2)}%`;
  changeEl.style.color = quote.changePercent >= 0 ? 'var(--green)' : 'var(--red)';

  document.getElementById('stockHigh').textContent =
    typeof quote.high === 'number' ? quote.high.toFixed(2) : '—';
  document.getElementById('stockLow').textContent =
    typeof quote.low === 'number' ? quote.low.toFixed(2) : '—';
  document.getElementById('stockOpen').textContent =
    typeof quote.open === 'number' ? quote.open.toFixed(2) : '—';

  stockInfoEl.style.display = 'flex';
  const timeLabel = savedTime || new Date().toLocaleTimeString('ru-RU');
  stockStatusEl.textContent = `${quote.source} · ${timeLabel}`;
  stockStatusEl.className = 'status';
}

function applySavedState() {
  const saved = loadState();
  const validCodes = new Set(CURRENCY_LIST.map(c => c.code));

  if (saved.amount !== undefined && saved.amount !== '') {
    amountEl.value = saved.amount;
  }
  fromSelect.value = validCodes.has(saved.from) ? saved.from : 'USD';
  toSelect.value = validCodes.has(saved.to) ? saved.to : 'KGS';

  const period = [7, 30, 90].includes(saved.period) ? saved.period : 7;
  currentPeriod = period;
  periodTabs.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.days, 10) === period);
  });

  if (typeof saved.stockSymbol === 'string' && saved.stockSymbol.trim()) {
    stockSymbolEl.value = saved.stockSymbol;
  }

  if (saved.lastStockQuote?.quote) {
    renderStockQuote(saved.lastStockQuote.quote, saved.lastStockQuote.time);
  }
}

populateSelects();
applySavedState();
updateCacheBar();

// ==================== ФОРМАТИРОВАНИЕ ====================
function formatMoney(value, code) {
  const curr = CURRENCY_LIST.find(c => c.code === code);
  if (!curr || Number.isNaN(value)) return '—';
  if (curr.type === 'fiat') {
    try {
      return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: code,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    } catch {
      return `${value.toFixed(2)} ${code}`;
    }
  }
  const decimals = curr.type === 'crypto' ? 8 : 4;
  return `${value.toLocaleString('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  })} ${code}`;
}

// ==================== КУРСЫ ====================
async function fetchJsonWithTimeout(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function getUsdRates() {
  const cached = getCached('usd_rates');
  if (cached) return cached;

  let lastErr;
  for (const base of CURRENCY_API_BASES) {
    try {
      const data = await fetchJsonWithTimeout(`${base}/usd.json`);
      if (data?.usd) {
        setCached('usd_rates', data.usd);
        return data.usd;
      }
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('Не удалось загрузить курсы валют');
}

function rateToUsd(curr, usdRates) {
  if (!curr) throw new Error('Валюта не найдена');
  if (curr.code === 'USD') return 1;
  if (curr.type === 'game') return curr.usdRate;
  const r = usdRates[curr.code.toLowerCase()];
  if (typeof r !== 'number' || r <= 0) {
    throw new Error(`Нет курса для ${curr.code}`);
  }
  return 1 / r;
}

// ==================== КОНВЕРТАЦИЯ ====================
async function convert() {
  saveState();

  const rawAmount = parseFloat(amountEl.value);
  const amount = Number.isFinite(rawAmount) && rawAmount >= 0 ? rawAmount : 0;
  const from = fromSelect.value;
  const to = toSelect.value;
  const fromCurr = CURRENCY_LIST.find(c => c.code === from);
  const toCurr = CURRENCY_LIST.find(c => c.code === to);

  statusMsg.textContent = 'Загрузка курсов…';
  statusMsg.className = 'status';

  try {
    const usdRates = await getUsdRates();
    const fromUsd = rateToUsd(fromCurr, usdRates);
    const toUsd = rateToUsd(toCurr, usdRates);
    const rate = fromUsd / toUsd;
    const result = amount * rate;

    resultValue.textContent = formatMoney(result, to);
    resultRate.textContent = `1 ${from} = ${formatMoney(rate, to)}`;
    statusMsg.textContent = `Обновлено: ${new Date().toLocaleTimeString('ru-RU')}`;

    updateChart(from, to, currentPeriod, usdRates);
  } catch (err) {
    console.error(err);
    resultValue.textContent = '—';
    resultRate.textContent = '';
    statusMsg.textContent = `Ошибка: ${err.message}`;
    statusMsg.className = 'status error';
  }
}

// ==================== ГРАФИК ====================
function destroyChart(message = '') {
  if (currentChart) {
    currentChart.destroy();
    currentChart = null;
  }
  if (chartStatus) {
    chartStatus.textContent = message;
    chartStatus.className = 'status';
  }
}

async function fetchFrankfurterChart(from, to, days) {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - days);
  const fmt = d => d.toISOString().slice(0, 10);
  const url = `${FRANKFURTER_API}/${fmt(start)}..${fmt(end)}?from=${from}&to=${to}`;
  const data = await fetchJsonWithTimeout(url);
  if (!data?.rates) throw new Error('Нет данных Frankfurter');

  return Object.entries(data.rates)
    .map(([date, r]) => ({ date, rate: r[to] }))
    .filter(p => typeof p.rate === 'number')
    .sort((a, b) => a.date.localeCompare(b.date));
}

async function fetchCrossHistory(fromCurr, toCurr, days, usdRates) {
  const step = days > 30 ? 3 : 1;
  const dates = [];
  for (let i = days; i >= 0; i -= step) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }

  const fromIsUsdOrGame = fromCurr.code === 'USD' || fromCurr.type === 'game';
  const toIsUsdOrGame = toCurr.code === 'USD' || toCurr.type === 'game';

  const points = await Promise.all(dates.map(async date => {
    try {
      let dayUsdRates = usdRates;
      if (!fromIsUsdOrGame || !toIsUsdOrGame) {
        const cacheKey = `usd_${date}`;
        dayUsdRates = getCached(cacheKey);
        if (!dayUsdRates) {
          let loaded = null;
          for (const base of CURRENCY_API_BASES) {
            const histBase = base.replace('@latest', `@${date}`);
            try {
              const res = await fetchJsonWithTimeout(`${histBase}/usd.json`, 4500);
              if (res?.usd) {
                loaded = res.usd;
                break;
              }
            } catch {
              // пробуем следующее зеркало
            }
          }
          if (!loaded) return null;
          dayUsdRates = loaded;
          setCached(cacheKey, dayUsdRates);
        }
      }

      const fromUsd = rateToUsd(fromCurr, dayUsdRates);
      const toUsd = rateToUsd(toCurr, dayUsdRates);
      return { date, rate: fromUsd / toUsd };
    } catch {
      return null;
    }
  }));

  return points.filter(Boolean);
}

async function updateChart(from, to, days, usdRates = null) {
  const fromCurr = CURRENCY_LIST.find(c => c.code === from);
  const toCurr = CURRENCY_LIST.find(c => c.code === to);

  if (!fromCurr || !toCurr) {
    destroyChart('Выберите валюту для отображения графика');
    return;
  }

  if (from === to) {
    destroyChart('Для одинаковых валют график не требуется (курс 1:1)');
    return;
  }

  if (chartStatus) {
    chartStatus.textContent = 'Загрузка динамики…';
    chartStatus.className = 'status';
  }

  let points = [];
  try {
    if (
      fromCurr.type === 'fiat' &&
      toCurr.type === 'fiat' &&
      FRANKFURTER_SUPPORTED.has(from) &&
      FRANKFURTER_SUPPORTED.has(to)
    ) {
      try {
        points = await fetchFrankfurterChart(from, to, days);
      } catch {
        const rates = usdRates || await getUsdRates();
        points = await fetchCrossHistory(fromCurr, toCurr, days, rates);
      }
    } else {
      const rates = usdRates || await getUsdRates();
      points = await fetchCrossHistory(fromCurr, toCurr, days, rates);
    }
  } catch (err) {
    console.warn('График:', err);
    points = [];
  }

  if (!points.length) {
    destroyChart('Исторические данные для этой пары временно недоступны');
    return;
  }

  if (chartStatus) chartStatus.textContent = '';

  const labels = points.map(p =>
    new Date(`${p.date}T00:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
  );
  const values = points.map(p => p.rate);
  const isUp = values[values.length - 1] >= values[0];
  const lineColor = isUp ? '#34d399' : '#f87171';

  if (currentChart) currentChart.destroy();
  const ctx = chartCanvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 280);
  gradient.addColorStop(0, isUp ? 'rgba(52, 211, 153, 0.25)' : 'rgba(248, 113, 113, 0.25)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  currentChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: `${from} → ${to}`,
        data: values,
        borderColor: lineColor,
        backgroundColor: gradient,
        borderWidth: 2,
        pointRadius: points.length > 45 ? 1 : 2.5,
        pointHoverRadius: 5,
        fill: true,
        tension: 0.3,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: c => `1 ${from} = ${c.parsed.y.toLocaleString('ru-RU', { maximumFractionDigits: 8 })} ${to}`,
          },
        },
      },
      scales: {
        x: {
          ticks: { color: '#94a3b8', maxTicksLimit: 10, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          ticks: { color: '#94a3b8', font: { size: 11 } },
          grid: { color: 'rgba(148,163,184,0.1)' },
        },
      },
    },
  });
}

// ==================== АКЦИИ ====================
function parseYahooChart(json) {
  const meta = json?.chart?.result?.[0]?.meta;
  if (!meta || typeof meta.regularMarketPrice !== 'number') return null;

  const price = meta.regularMarketPrice;
  const prevClose = meta.chartPreviousClose ?? meta.previousClose ?? price;
  const changePercent = prevClose ? ((price - prevClose) / prevClose) * 100 : 0;

  return {
    price,
    changePercent,
    high: meta.regularMarketDayHigh,
    low: meta.regularMarketDayLow,
    open: meta.regularMarketOpen,
    currency: meta.currency || 'USD',
    source: 'Yahoo Finance',
  };
}

function parseStooqCsv(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return null;
  const cols = lines[1].split(',');
  if (cols.length < 7) return null;

  const open = parseFloat(cols[3]);
  const high = parseFloat(cols[4]);
  const low = parseFloat(cols[5]);
  const close = parseFloat(cols[6]);
  if (!Number.isFinite(close) || close <= 0) return null;

  const changePercent = Number.isFinite(open) && open > 0 ? ((close - open) / open) * 100 : 0;

  return {
    price: close,
    changePercent,
    high: Number.isFinite(high) ? high : null,
    low: Number.isFinite(low) ? low : null,
    open: Number.isFinite(open) ? open : null,
    currency: 'USD',
    source: 'Stooq',
  };
}

async function fetchStockQuote(symbol) {
  const encodedSymbol = encodeURIComponent(symbol);
  const yahooDirect = `https://query1.finance.yahoo.com/v8/finance/chart/${encodedSymbol}?interval=1d&range=1d`;
  const yahooFallbackHost = `https://query2.finance.yahoo.com/v8/finance/chart/${encodedSymbol}?interval=1d&range=1d`;

  const proxyBuilders = [
    u => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`,
    u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
    u => `https://thingproxy.freeboard.io/fetch/${u}`,
  ];

  for (const url of [yahooDirect, yahooFallbackHost]) {
    try {
      const json = await fetchJsonWithTimeout(url, 5000);
      const parsed = parseYahooChart(json);
      if (parsed) return parsed;
    } catch {
      // переходим к прокси
    }
  }

  for (const buildProxy of proxyBuilders) {
    try {
      const res = await fetch(buildProxy(yahooDirect), { signal: AbortSignal.timeout(7000) });
      if (!res.ok) continue;

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const wrapper = await res.json();
        const payload = typeof wrapper?.contents === 'string'
          ? JSON.parse(wrapper.contents)
          : wrapper;
        const parsed = parseYahooChart(payload);
        if (parsed) return parsed;
      } else {
        const text = await res.text();
        try {
          const parsed = parseYahooChart(JSON.parse(text));
          if (parsed) return parsed;
        } catch {
          // не JSON
        }
      }
    } catch {
      // следующий прокси
    }
  }

  const stooqTicker = symbol.includes('.') ? symbol.toLowerCase() : `${symbol.toLowerCase()}.us`;
  const stooqUrl = `https://stooq.com/q/l/?s=${encodeURIComponent(stooqTicker)}&f=sd2t2ohlcv&h&e=csv`;
  for (const buildProxy of proxyBuilders) {
    try {
      const res = await fetch(buildProxy(stooqUrl), { signal: AbortSignal.timeout(7000) });
      if (!res.ok) continue;

      const contentType = res.headers.get('content-type') || '';
      let csv = '';
      if (contentType.includes('application/json')) {
        const wrapper = await res.json();
        csv = typeof wrapper?.contents === 'string' ? wrapper.contents : '';
      } else {
        csv = await res.text();
      }
      const parsed = parseStooqCsv(csv);
      if (parsed) return parsed;
    } catch {
      // следующий прокси
    }
  }

  throw new Error(
    'Не удалось получить котировки: публичные CORS-прокси блокируют запросы из браузера или тикер не найден. Запустите проект через локальный сервер или подключите API с ключом.'
  );
}

async function handleFetchStock() {
  const symbol = stockSymbolEl.value.trim().toUpperCase();
  stockSymbolEl.value = symbol;
  saveState();

  if (!symbol) {
    stockStatusEl.textContent = 'Введите тикер';
    stockStatusEl.className = 'status error';
    return;
  }

  stockStatusEl.textContent = 'Загрузка котировок…';
  stockStatusEl.className = 'status';

  try {
    const quote = await fetchStockQuote(symbol);
    const time = new Date().toLocaleTimeString('ru-RU');
    renderStockQuote(quote, time);
    saveState({ lastStockQuote: { quote, time } });
  } catch (err) {
    console.error(err);
    stockStatusEl.textContent = `Ошибка: ${err.message}`;
    stockStatusEl.className = 'status error';
    stockInfoEl.style.display = 'none';
  }
}

fetchStockBtn.addEventListener('click', handleFetchStock);
stockSymbolEl.addEventListener('input', () => saveState());
stockSymbolEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleFetchStock();
});

// ==================== СОБЫТИЯ ====================
swapBtn.addEventListener('click', () => {
  const tmp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = tmp;
  convert();
});

[amountEl, fromSelect, toSelect].forEach(el => {
  el.addEventListener('input', convert);
  el.addEventListener('change', convert);
});

periodTabs.addEventListener('click', e => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  periodTabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  currentPeriod = parseInt(btn.dataset.days, 10);
  saveState();
  updateChart(fromSelect.value, toSelect.value, currentPeriod);
});

if (clearCacheBtn) {
  clearCacheBtn.addEventListener('click', clearAllCache);
}

// ==================== СТАРТ ====================
convert();