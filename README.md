# Kampüs Etkinlikleri — Web Teknolojileri Projesi (Full-Stack)

**Öğrenci:** Deniz Opak (`2311012037`)  
**Canlı Vercel Adresi:** https://denizopak-frontend.vercel.app

Bu proje, Web Teknolojileri dersi kapsamında geliştirilen **Kampüs Etkinlik Yönetim Sistemi** full-stack (`frontend/` + `backend/`) uygulamasıdır.

## Klasör Yapısı

- **`frontend/`**: React + Vite + TypeScript + Axios SPA uygulaması (`http://localhost:5173`)
- **`backend/`**: Node.js + Express + MongoDB (Mongoose) + JWT REST API sunucusu (`http://localhost:3000`)

## Kurulum ve Çalıştırma (İki Terminal)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Detaylı bilgi için [`backend/README.md`](./backend/README.md) ve [`frontend/README.md`](./frontend/README.md) dosyalarına bakabilirsiniz.
