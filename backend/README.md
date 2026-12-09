# Kampüs Etkinlikleri — Backend (Express + MongoDB + JWT REST API)

**Öğrenci:** Deniz Opak (`2311012037`)

## Kurulum ve Çalıştırma

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Üretim modunda başlatmak için:

```bash
npm start
```

## Ortam Değişkenleri (`.env`)

| Değişken | Örnek Değer | Açıklama |
| :--- | :--- | :--- |
| `PORT` | `3000` | Express API sunucusunun dinlediği port (`http://localhost:3000`) |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/kampus` | MongoDB (yerel veya Atlas) bağlantı adresi |
| `JWT_SECRET` | `change-this-to-a-long-random-secret` | JWT imzalama gizli anahtarı (zorunlu) |
| `JWT_EXPIRES_IN` | `1h` | Token geçerlilik süresi |
| `CORS_ORIGIN` | `http://localhost:5173` | İzin verilen frontend adresi (CORS) |

## REST API Sözleşmesi

### Kimlik Doğrulama (`/auth`)

| Method | Endpoint | Yetki | Amaç | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Herkese açık | Yeni kullanıcı kaydı | `201` | `400`, `409` |
| `POST` | `/auth/login` | Herkese açık | Giriş ve JWT token alma | `200` | `401` |
| `GET` | `/auth/me` | Bearer Token | Token sahibi kullanıcı bilgisi | `200` | `401` |

### Etkinlikler (`/events`) ve Sağlık (`/health`)

| Method | Endpoint | Yetki | Amaç | Başarılı | Hata |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | Herkese açık | Sunucu sağlık kontrolü | `200` | — |
| `GET` | `/events` | Herkese açık | Listeyi getir (`?search=` ve `?category=`) | `200` | — |
| `GET` | `/events/upcoming` | Herkese açık | Bugün ve sonrası etkinlikler | `200` | — |
| `GET` | `/events/:id` | Herkese açık | Tek etkinlik (`_id` ile) | `200` | `404` |
| `POST` | `/events` | Bearer Token | Yeni etkinlik (`owner` token'dan gelir) | `201` | `400`, `401` |
| `PATCH` | `/events/:id` | Sadece sahibi | Kısmi güncelleme | `200` | `400`, `401`, `403`, `404` |
| `DELETE` | `/events/:id` | Sadece sahibi | Etkinlik silme (gövdesiz yanıt) | `204` | `401`, `403`, `404` |

### Tarih Biçimi

- API genelinde tarihler `"GG-AA-YYYY"` biçimindedir (örnek: `"15-10-2026"`).
- Veritabanında gerçek `Date` olarak saklanır, JSON yanıtında `"GG-AA-YYYY"` olarak döner.

### Durum Kodları (Status Codes)

- **`200`** tamam (OK)
- **`201`** oluşturuldu (Created)
- **`204`** içerik yok (No Content — yanıt gövdesi yok)
- **`400`** eksik/yanlış veri (Bad Request)
- **`401`** kimlik doğrulanmadı (Unauthorized — token yok, bozuk, süresi dolmuş veya hatalı giriş)
- **`403`** yetkisiz erişim (Forbidden — etkinliğin sahibi değil)
- **`404`** bulunamadı (Not Found)
- **`409`** çakışma (Conflict — e-posta zaten kayıtlı)
- **`500`** sunucu hatası (Internal Server Error)

### Standart Hata Biçimi

```json
{
  "error": {
    "message": "Event not found"
  }
}
```
