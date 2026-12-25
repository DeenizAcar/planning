# Güzin'in ve Deniz'in 2027'si

Yan yana iki planlama sitesi: Güzin'in çayırı (kuzu Pamuk) ve Deniz'in koyu (mavi kuzu Miço). Aynı kod ikisini de çalıştırır; hangisi olduğunu `<html data-kim>` söyler.

- **Çayır:** https://deenizacar.github.io/planning/
- **Koy:** https://deenizacar.github.io/planning/deniz/

Bölümler: Gün, Hafta, Ay, Örgüler/Dalgalar (alışkanlıklar), Dilekler/Şişeler, Bahçe/Resif (365 gün) ve **Patika**.

**Patika** iki siteyi bağlar: mesaj, hediye, ileri tarihli sürpriz, kalp, dilek ve örgülere not, maskot ziyareti. Paylaşılan yalnızca "gizli" işaretlenmemiş dilekler ile örgülerdir; günler, notlar ve ruh hâli paylaşılmaz.

Veriler tarayıcıda (localStorage) durur. Özel linkle (`#bag=…`) açılan cihazlar uçtan uca şifreli bir kopya üzerinden (Supabase) eşitlenir; anahtar linktedir, sunucuya gitmez. Özel linkler bu repoya asla yazılmamalı.
Derleme yok: düz HTML, CSS ve JS. `main`'e push edilince GitHub Actions yayınlar.
