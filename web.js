// 1. HTML içindeki elemanları seçiyoruz
const addButton = document.getElementById('add-button');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalAmountDisplay = document.getElementById('total-amount'); // Toplam harcama yazısı

// Bütçe elemanları
const initialBudgetInput = document.getElementById('initial-budget');
const setBudgetBtn = document.getElementById('set-budget-btn');
const remainingAmountDisplay = document.getElementById('remaining-amount'); // Cebimde kalan yazısı

// Hafızada tutacağımız değişkenler
let toplamHarcama = 0;
let toplamButce = 0;

// 2. Bütçe kaydetme butonuna tıklandığında çalışacak olay
setBudgetBtn.addEventListener('click', function() {
    const budgetValue = Number(initialBudgetInput.value.trim());

    if (isNaN(budgetValue) || budgetValue <= 0) {
        alert('Lütfen geçerli bir başlangıç bütçesi giriniz!');
        return;
    }

    toplamButce = budgetValue;
    
    // Kalan parayı hesaplayıp ekrana yazdırıyoruz
    let kalanPara = toplamButce - toplamHarcama;
    remainingAmountDisplay.textContent = kalanPara + ' TL';

    alert('Başlangıç bütçeniz kaydedildi: ' + toplamButce + ' TL');
    initialBudgetInput.value = ''; // İnputu temizle
});

// 3. Harcama Ekle butonuna tıklama olayı
addButton.addEventListener('click', function() {
    const name = expenseNameInput.value.trim();
    const amountStr = expenseAmountInput.value.trim();

    // Boşluk kontrolü
    if (name === '' || amountStr === '') {
        alert('Lütfen harcama adını ve tutarını eksiksiz gir!');
        return;
    }

    const amount = Number(amountStr);

    if (isNaN(amount) || amount <= 0) {
        alert('Lütfen geçerli bir tutar giriniz!');
        return;
    }

    // Bütçe kontrolü
    if (toplamButce === 0) {
        alert('Önce üst kısımdan toplam bütçeni belirleyip "Kaydet" butonuna basmalısın kanka!');
        return;
    }

    // Harcama tutarı kalan paradan büyükse uyarı verelim
    let mevcutKalan = toplamButce - toplamHarcama;
    if (amount > mevcutKalan) {
        alert('Dikkat! Cebindeki kalan paradan daha büyük bir harcama girdin!');
    }

    // 4. Toplam harcamayı artırıyoruz
    toplamHarcama = toplamHarcama + amount;
    totalAmountDisplay.textContent = toplamHarcama + ' TL'; 

    // 5. Cebimde kalan parayı güncelliyoruz (Toplam Bütçe - Toplam Harcama)
    let yeniKalan = toplamButce - toplamHarcama;
    remainingAmountDisplay.textContent = yeniKalan + ' TL';

    // 6. Yeni li elemanı oluşturma ve listeye ekleme
    const li = document.createElement('li');
    li.className = 'expense-item';

    li.innerHTML = `
        <span>${name}</span>
        <strong>${amount} TL</strong>
    `;

    expenseList.appendChild(li);

    // 7. İnputları temizleme ve imleci başa alma
    expenseNameInput.value = '';
    expenseAmountInput.value = '';
    expenseNameInput.focus();
});