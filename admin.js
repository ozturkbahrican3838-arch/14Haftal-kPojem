const KEY = 'cebimde_kalan_expenses';
const form = document.getElementById('kayit-form');
const duzenleId = document.getElementById('duzenle-id');
const ad = document.getElementById('ad');
const kategori = document.getElementById('kategori');
const tutar = document.getElementById('tutar');
const tarih = document.getElementById('tarih');
const odeme = document.getElementById('odeme');
const notAlani = document.getElementById('not');
const ara = document.getElementById('ara');
const tabloGovde = document.getElementById('tablo-govde');
const topKayit = document.getElementById('top-kayit');
const topTutar = document.getElementById('top-tutar');
const sonListe = document.getElementById('son-liste');
const formBaslik = document.getElementById('form-baslik');
const kaydetBtn = document.getElementById('kaydet-btn');
const iptalBtn = document.getElementById('iptal-btn');

const oku = () => JSON.parse(localStorage.getItem(KEY)) || [];
const yaz = (d) => localStorage.setItem(KEY, JSON.stringify(d));

function ciz() {
  const veri = oku();
  const q = ara.value.toLowerCase().trim();
  const filtre = veri.filter(x =>
    x.ad.toLowerCase().includes(q) || x.kategori.toLowerCase().includes(q)
  );

  topKayit.textContent = veri.length;
  topTutar.textContent = veri.reduce((s, x) => s + Number(x.tutar), 0) + ' TL';

  sonListe.innerHTML = [...veri].reverse().slice(0, 5)
    .map(x => `<li>${x.ad} - ${x.tutar} TL (${x.tarih})</li>`).join('');

  tabloGovde.innerHTML = filtre.map(x => `
    <tr>
      <td>#${x.id}</td>
      <td>${x.ad}</td>
      <td>${x.kategori}</td>
      <td>${x.tutar} TL</td>
      <td>${x.tarih}</td>
      <td>${x.odeme}</td>
      <td>
        <button type="button" onclick="duzenle(${x.id})">Düzenle</button>
        <button type="button" onclick="sil(${x.id})">Sil</button>
      </td>
    </tr>
  `).join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const kayit = {
    id: duzenleId.value ? Number(duzenleId.value) : Date.now(),
    ad: ad.value.trim(),
    kategori: kategori.value,
    tutar: Number(tutar.value),
    tarih: tarih.value,
    odeme: odeme.value,
    not: notAlani.value.trim()
  };
  const veri = oku();
  const idx = veri.findIndex(x => x.id === kayit.id);
  if (idx > -1) veri[idx] = kayit; else veri.push(kayit);
  yaz(veri);
  sifirla();
  ciz();
});

window.duzenle = (id) => {
  const x = oku().find(k => k.id === id);
  if (!x) return;
  duzenleId.value = x.id;
  ad.value = x.ad; kategori.value = x.kategori; tutar.value = x.tutar;
  tarih.value = x.tarih; odeme.value = x.odeme; notAlani.value = x.not || '';
  formBaslik.textContent = 'Kayıt Güncelle';
  kaydetBtn.textContent = 'Güncelle';
  iptalBtn.hidden = false;
};

window.sil = (id) => {
  if (!confirm('Bu kayıt silinsin mi?')) return;
  yaz(oku().filter(k => k.id !== id));
  ciz();
};

function sifirla() {
  form.reset();
  duzenleId.value = '';
  formBaslik.textContent = 'Yeni Kayıt Ekle';
  kaydetBtn.textContent = 'Kaydet';
  iptalBtn.hidden = true;
}

iptalBtn.addEventListener('click', sifirla);
ara.addEventListener('input', ciz);
ciz();