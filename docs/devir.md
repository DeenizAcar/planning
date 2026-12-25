# Devir notu

## Şu anki durum
- **Ne:** Güzin için 2027 planlama sitesi (düz HTML/CSS/JS, derleme yok), yayında: https://deenizacar.github.io/planning/ . 15 Ocak doğum günü teması ve telefon-bilgisayar eşitlemesi var.
- **Eşitleme:** `js/sync.js`; Supabase projesi `planning-sync` (`private.rooms`, `room_get`/`room_put`). Kayıt uçtan uca şifreli, anahtar özel linkte (`#bag=…`). **Özel link repoya yazılmaz**, Deniz'de ve Güzin'de durur.
- **Sıradaki adım:** Yok; istek gelirse devam.
- **Bekleyen onay:** Yok.
- **Dikkat:** Ücretsiz Supabase projesi uzun süre hiç kullanılmazsa duraklar; veriler cihazda kalır, panelden yeniden başlatılır. Repo herkese açık; kişisel bilgi ekleme. Veri biçimi değişirse `js/store.js` içindeki `clean()` eski kayıtları korumalı (localStorage anahtarı `guzin-2027`).

## Dosyalar
- `js/data.js` aylar, tatiller, renk temaları, Pamuk'un sözleri
- `js/art.js` bütün SVG çizimler
- `js/store.js` kayıt, doğrulama, yedek
- `js/sync.js` şifreleme, birleştirme, eşitleme
- `js/app.js` bölümler ve etkileşim
