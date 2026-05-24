// Quiz cevap kontrol fonksiyonu
function cevapKontrol(kullaniciCevabi) {
    // HTML'deki "quiz-sonuc" id'li boş p etiketini bulup bir değişkene atıyoruz
    let sonucAlani = document.getElementById("quiz-sonuc");

    // Eğer kullanıcının bastığı buton 'Odunsu' ise (Doğru Cevap)
    if (kullaniciCevabi === 'Odunsu') {
        sonucAlani.innerHTML = "Tebrikler! Doğru bildin. İndirim Kodun: <strong>BEAUTY20</strong>";
        sonucAlani.style.color = "green"; // Yazı rengini yeşil yap
    } 
    // Eğer yanlış bir butona bastıysa
    else {
        sonucAlani.innerHTML = "Maalesef yanlış cevap. Şansını tekrar dene!";
        sonucAlani.style.color = "red"; // Yazı rengini kırmızı yap
    }
}