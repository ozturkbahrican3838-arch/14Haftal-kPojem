// 1. HTML içindeki elemanları seçiyoruz
const addButton = document.getElementById('add-button');
const expenseNameInput = document.getElementById('expense-name');
const expenseCategorySelect = document.getElementById('expense-category');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalAmountDisplay = document.getElementById('total-amount');
const budgetAmountDisplay = document.getElementById('budget-amount');
const searchInput = document.getElementById('search-input');
const visibleCountDisplay = document.getElementById('visible-count');
const filterButtons = document.querySelectorAll('.filter-btn');

// Bütçe elemanları
const initialBudgetInput = document.getElementById('initial-budget');
const setBudgetBtn = document.getElementById('set-budget-btn');
const remainingAmountDisplay = document.getElementById('remaining-amount');

// Hafızada tutacağımız değişkenler
let toplamHarcama = 0;
let toplamButce = 0;
let seciliKategori = 'Tümü';

// Kategoriye göre rozet sınıfı döndürür
function getCategoryBadgeClass(category) {
    const map = {
        'Online alışveriş': 'tag-online',
        'Giyim': 'tag-giyim',
        'Kozmetik': 'tag-kozmetik',
        'Yemek': 'tag-yemek',
        'Teknolojik': 'tag-teknolojik',
        'Faturalar': 'tag-faturalar'
    };
    return map[category] || '';
}

// Arama + Kategori filtreleme fonksiyonu
function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const items = expenseList.querySelectorAll('.expense-item');
    let visibleCount = 0;

    items.forEach(function(item) {
        const itemCategory = item.dataset.category || '';
        const itemName = (item.dataset.name || '').toLowerCase();

        const matchesCategory = (seciliKategori === 'Tümü') || (itemCategory === seciliKategori);
        const matchesSearch = (query === '') ||
            itemName.includes(query) ||
            itemCategory.toLowerCase().includes(query);

        if (matchesCategory && matchesSearch) {
            item.style.display = 'flex';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    if (visibleCountDisplay) {
        visibleCountDisplay.textContent = visibleCount + ' kayıt';
    }

    const existingEmpty = expenseList.querySelector('.empty-state');
    if (existingEmpty) {
        existingEmpty.remove();
    }

    if (items.length > 0 && visibleCount === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'empty-state';
        emptyLi.textContent = 'Bu filtreye uygun harcama bulunamadı.';
        expenseList.appendChild(emptyLi);
    }
}

// 2. Bütçe kaydetme butonu
setBudgetBtn.addEventListener('click', function() {
    const budgetValue = Number(initialBudgetInput.value.trim());

    if (isNaN(budgetValue) || budgetValue <= 0) {
        alert('Lütfen geçerli bir başlangıç bütçesi giriniz!');
        return;
    }

    toplamButce = budgetValue;
    budgetAmountDisplay.textContent = toplamButce + ' TL';

    const kalanPara = toplamButce - toplamHarcama;
    remainingAmountDisplay.textContent = kalanPara + ' TL';

    alert('Başlangıç bütçeniz kaydedildi: ' + toplamButce + ' TL');
    initialBudgetInput.value = '';
});

// 3. Harcama ekle butonu
addButton.addEventListener('click', function() {
    const name = expenseNameInput.value.trim();
    const category = expenseCategorySelect ? expenseCategorySelect.value : 'Online alışveriş';
    const amountStr = expenseAmountInput.value.trim();

    if (name === '' || amountStr === '') {
        alert('Lütfen harcama adını ve tutarını eksiksiz gir!');
        return;
    }

    const amount = Number(amountStr);

    if (isNaN(amount) || amount <= 0) {
        alert('Lütfen geçerli bir tutar giriniz!');
        return;
    }

    if (toplamButce === 0) {
        alert('Önce üst kısımdan toplam bütçeni belirleyip "Kaydet" butonuna basmalısın kanka!');
        return;
    }

    const mevcutKalan = toplamButce - toplamHarcama;
    if (amount > mevcutKalan) {
        alert('Dikkat! Cebindeki kalan paradan daha büyük bir harcama girdin!');
    }

    toplamHarcama = toplamHarcama + amount;
    totalAmountDisplay.textContent = toplamHarcama + ' TL';

    const yeniKalan = toplamButce - toplamHarcama;
    remainingAmountDisplay.textContent = yeniKalan + ' TL';

    const li = document.createElement('li');
    li.className = 'expense-item';
    li.dataset.category = category;
    li.dataset.name = name;

    const badgeClass = getCategoryBadgeClass(category);

    li.innerHTML = `
        <div class="expense-info">
            <span class="expense-name">${name}</span>
            <span class="category-tag ${badgeClass}">${category}</span>
        </div>
        <strong class="expense-amount">${amount} TL</strong>
    `;

    expenseList.appendChild(li);
    applyFilters();

    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseNameInput.focus();
});

// 4. Kategori butonlarına tıklama olayı
filterButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterButtons.forEach(function(b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');
        seciliKategori = btn.dataset.category || 'Tümü';
        applyFilters();
    });
});

// 5. Arama kutusuna yazıldıkça anlık filtrele
if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
}