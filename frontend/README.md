# Kampüs Etkinlikleri — Frontend

**Öğrenci:** Deniz Opak (`2311012037`)  
**Canlı Vercel Adresi:** https://denizopak-frontend.vercel.app

## Kurulum ve Çalıştırma

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Ortam Değişkenleri (`.env`)

| Değişken | Örnek Değer | Açıklama |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:3000` | Backend REST API adresi |

## Route Listesi

| Adres | Sayfa | Yetki | Açıklama |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Herkese açık | `/events/upcoming` üzerinden yaklaşan etkinlikler |
| `/events` | `EventsPage` | Herkese açık | Tüm etkinlikler, backend arama (`?search=`) ve kategori (`?category=`) |
| `/events/:id` | `EventDetailPage` | Herkese açık | API'den çekilen etkinlik detayı (güncelle bağlantısı sadece sahibine) |
| `/admin` | `AdminPage` | Giriş gerekli | Etkinlik yönetim tablosu (Düzenle/Sil sadece sahibine) |
| `/admin/new` | `AddEventPage` | Giriş gerekli | Yeni etkinlik ekleme formu |
| `/admin/:id/edit` | `EditEventPage` | Sadece sahibi | Etkinlik güncelleme formu |
| `/login` | `LoginPage` | Herkese açık | Gerçek JWT giriş formu |
| `/register` | `RegisterPage` | Herkese açık | Gerçek kullanıcı kayıt formu |
| `/forgot-password` | `ForgotPasswordPage` | Herkese açık | Şifre yenileme formu |
| `*` | `NotFoundPage` | Herkese açık | Sayfa bulunamadı (404) |
