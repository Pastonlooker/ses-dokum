# Ses Döküm Aracı

Ses kayıtlarını cihazdan çıkarmadan yazıya döken, Türkçe arayüzlü web aracı.

**Aç:** https://pastonlooker.github.io/ses-dokum/

- Telefon ve bilgisayarda çalışır; ana ekrana uygulama gibi eklenebilir.
- Uzun kaydı parça parça açar. Sayfa kapanırsa döküm, yeniden açılınca kaldığı yerden sürer; sonuçlar tarayıcıda saklanır.
- Birden çok kaydı sırayla döker (Otomasyon sekmesi).
- iPhone'da yalnızca “Hızlı” model kullanılır; daha isabetli modeller bilgisayarda açılır.
- Word, metin, SRT, VTT ve JSON çıktısı verir.
- Dökümden ya da eklenen belgeden (Word, PDF, PowerPoint, metin, altyazı) görsel ders notu hazırlar; simge, şema, terim ve renk teması kütüphanesi içerir.
- Ders notundaki cümleleri anlamına göre küçük bir model seçer (all-MiniLM-L6-v2, 23 MB); her şey cihazda çalışır.
- Ses modeli ilk kullanımda huggingface.co adresinden iner, sonra internetsiz çalışır.
- Ses kaydı hiçbir yere gönderilmez (isteğe bağlı bulut motoru seçilmedikçe).

Kullanılan açık kaynaklar: Whisper (MIT), Transformers.js (Apache 2.0), ONNX Runtime (MIT), Tabler Icons (MIT), Fluent Emoji (MIT), Mediabunny (MPL 2.0), QR Code Generator (MIT), PDF.js (Apache 2.0), all-MiniLM-L6-v2 / sentence-transformers (Apache 2.0), Bricolage Grotesque ve Atkinson Hyperlegible (OFL).

Designer & Developer: **Mete VAROL**, Mühendis
© 2026 Mete VAROL. Tüm hakları saklıdır.
