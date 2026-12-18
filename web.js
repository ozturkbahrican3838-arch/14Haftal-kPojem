const EXPENSE_KEY = 'cebimde_kalan_expenses';
const BUDGET_KEY = 'cebimde_kalan_budget';

const budgetInput =
  document.getElementById('initial-budget') ||
  document.getElementById('budget-input') ||
  document.querySelector('input[placeholder*="5000"]');

const setBudgetBtn =
  document.getElementById('set-budget-btn') ||
  document.getElementById('save-budget-btn') ||
  Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'Kaydet');

const nameInput =
  document.getElementById('expense-name') ||
  document.querySelector('input[placeholder*="Kazak"]');

const categorySelect =
  document.getElementById('expense-category') ||
  document.querySelector('#form-section select') ||
  document.querySelector('select');

const amountInput =
  document.getElementById('expense-amount') ||
  document.querySelector('input[placeholder*="250"]');

const addBtn =
  document.getElementById('add-button') ||
  Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Harcamayı Ekle'));

const searchInput =
  document.getElementById('search-input') ||
  document.querySelector('input[placeholder*="ara"]');

const listEl =
  document.getElementById('expense-list') ||
  document.querySelector('#list-section ul');

const countEl = document.getElementById('expense-count');
const totalBudgetEl = document.getElementById('total-budget') || document.getElementById('budget-amount');
const totalExpenseEl = document.getElementById('total-amount');
const remainingEl = document.getElementById('remaining-amount');

let aktifKategori = 'Tümü';

const okuHarcama = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(EXPENSE_KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const yazHarcama = (liste) => {
  localStorage.setItem(EXPENSE_KEY, JSON.stringify(liste));
};

const okuButce = () => Number(localStorage.getItem(BUDGET_KEY)) || 0;

function kartlariGuncelle(liste) {
  const butce = okuButce();
  const toplamHarcama = liste.reduce((top, x) => top + Number(x.tutar ?? x.amount ?? 0), 0);
  const kalan = butce - toplamHarcama;

  if (totalBudgetEl) totalBudgetEl.textContent = butce + ' TL';
  if (totalExpenseEl) totalExpenseEl.textContent = toplamHarcama + ' TL';
  if (remainingEl) remainingEl.textContent = kalan + ' TL';
  if (countEl) countEl.textContent = liste.length + ' kayıt';
}

function listeyiCiz() {
  const tumListe = okuHarcama();
  kartlariGuncelle(tumListe);

  if (!listEl) return;

  const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
  const filtrelenmis = tumListe.filter((x) => {
    const ad = String(x.ad ?? x.name ?? '');
    const kat = String(x.kategori ?? x.category ?? 'Genel');
    const kategoriUygun = aktifKategori === 'Tümü' || kat.toLowerCase() === aktifKategori.toLowerCase();
    const aramaUygun = !q || ad.toLowerCase().includes(q) || kat.toLowerCase().includes(q);
    return kategoriUygun && aramaUygun;
  });

  if (filtrelenmis.length === 0) {
    listEl.innerHTML = '<li class="expense-item"><span>Kayıt bulunamadı.</span></li>';
    return;
  }

  listEl.innerHTML = filtrelenmis
    .slice()
    .reverse()
    .map((x) => {
      const ad = x.ad ?? x.name ?? 'Kayıt';
      const kat = x.kategori ?? x.category ?? 'Genel';
      const tutar = Number(x.tutar ?? x.amount ?? 0);
      return `<li class="expense-item"><span>${ad} <small>(${kat})</small></span><strong>${tutar} TL</strong></li>`;
    })
    .join('');
}

if (setBudgetBtn && budgetInput) {
  setBudgetBtn.addEventListener('click', () => {
    const val = Number(String(budgetInput.value).trim());
    if (Number.isNaN(val) || val <= 0) {
      alert('Geçerli bir bütçe gir!');
      return;
    }
    localStorage.setItem(BUDGET_KEY, String(val));
    budgetInput.value = '';
    listeyiCiz();
  });
}

if (addBtn && nameInput && amountInput) {
  addBtn.addEventListener('click', () => {
    const ad = nameInput.value.trim();
    const tutar = Number(String(amountInput.value).trim());
    const kategori = categorySelect && categorySelect.value ? categorySelect.value : 'Genel';

    if (!ad || Number.isNaN(tutar) || tutar <= 0) {
      alert('Harcama adı ve geçerli bir tutar gir!');
      return;
    }

    const liste = okuHarcama();
    liste.push({
      id: Date.now(),
      ad,
      kategori,
      tutar,
      tarih: new Date().toISOString().split('T')[0],
      odeme: 'Nakit',
      not: 'Ana siteden eklendi'
    });

    yazHarcama(liste);
    nameInput.value = '';
    amountInput.value = '';
    nameInput.focus();
    listeyiCiz();
  });
}

document.querySelectorAll('button').forEach((btn) => {
  const metin = btn.textContent.trim();
  const bilinenKategoriler = [
    'Tümü',
    'Online alışveriş',
    'Giyim',
    'Kozmetik',
    'Yemek',
    'Teknolojik',
    'Faturalar',
    'Genel'
  ];
  if (bilinenKategoriler.includes(metin)) {
    btn.addEventListener('click', () => {
      aktifKategori = metin;
      listeyiCiz();
    });
  }
});

if (searchInput) {
  searchInput.addEventListener('input', listeyiCiz);
}

window.addEventListener('storage', listeyiCiz);
document.addEventListener('DOMContentLoaded', listeyiCiz);
listeyiCiz();