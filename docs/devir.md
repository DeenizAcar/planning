# Devir notu

## Şu anki durum
- **Ne:** İki kardeş site (düz HTML/CSS/JS, derleme yok). Güzin: https://deenizacar.github.io/planning/ , Deniz: https://deenizacar.github.io/planning/deniz/ . Aralarında "Patika" var (mesaj, hediye, kalp, not, ziyaret). İkisinde de altta, kullanılınca kaybolan "Kısayol oluştur" var.
- **Eşitleme:** `js/sync.js`; Supabase projesi `planning-sync` (`private.rooms`, `room_get`/`room_put`). Üç oda: Güzin'inki, Deniz'inki, ortak patika. Hepsi uçtan uca şifreli. **Özel linkler (`#bag=…`) repoya yazılmaz.** Patika kodu Güzin'in kodundan tek yönlü türer; Deniz'inki kendi şifreli kaydındaki `patika` alanındadır.
- **Kararlar:** Dilek ve örgüler onay istenmeden paylaşılır (Deniz istedi); site bunu bir kez bilgi penceresiyle söyler, tek tek gizlenebilir. Deniz'de gün 05.00'te biter.
- **Son iş:** Görseller baştan yenilendi (canlı manzara, gerçek saate göre gök, yeni koyunlar, defter/cam paneller, sayfa sonu sahnesi). Kayıt biçimi değişmedi.
- **Sıradaki adım:** Yok; istek gelirse devam.
- **Bekleyen onay:** Yok. Deniz'in doğum günü kendi şifreli kaydında (`bday`), Sandık'tan değişir; repoya yazılmaz.
- **Dikkat:** Ücretsiz Supabase projesi uzun süre hiç kullanılmazsa duraklar; veriler cihazda kalır, panelden yeniden başlatılır. Repo herkese açık; kişisel bilgi ekleme. Veri biçimi değişirse `clean()`, `flat()` ve `build()` eski kayıtları korumalı. Yeni js dosyası `sw.js` listesine, yeni klasör `pages.yml`'deki `cp` satırına eklenmeli. Patika dolarsa (~430 bin karakter) en eski düz mesajlar düşer.

## Dosyalar
- `js/kim.js` hangi site, adlar, anahtarlar; `js/dunya.js` o sitenin veri ve çizimlerini seçer
- `js/data.js` ortak veriler + çayırın sözleri; `js/koy.js` koyun sözleri
- `js/isik.js` saate/aya göre gök ve ışık; `js/sahne.js` katmanlı manzara, uçuşanlar (canvas), sayfa sonu sahnesi
- `js/art.js` koyun, çiçek, ağaç (`shade()` düz renkleri ışıklı geçişe çevirir), `js/koy-art.js` koy, `js/hediye.js` hediye çizimleri
- `js/store.js` kayıt, doğrulama; `js/yol.js` patika defteri; `js/sync.js` şifreleme, birleştirme, eşitleme
- `js/app.js` bölümler ve etkileşim; `deniz/` koyun sayfası, manifesti, service worker'ı
- `kur.webmanifest` masaüstü/Android kurulumu için (start_url'lü); iPhone'da start_url'süz `manifest.webmanifest` kalır ki kısayol özel linki korusun
