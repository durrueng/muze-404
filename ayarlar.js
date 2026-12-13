const MUZE_AYARLAR = {
  whatsappNo: "905430354130", 
  telefonGorunen: "+90 543 035 41 30",
  eposta: "durrueng@gmail.com",
  adres: "Karaköy Rıhtım Aralığı No: 404, İstanbul (Sanal & Randevulu Galeri)"
};

function whatsappLinkOlustur(mesaj) {
  return `https://wa.me/${MUZE_AYARLAR.whatsappNo}?text=${encodeURIComponent(mesaj)}`;
}