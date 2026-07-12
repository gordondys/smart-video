# Coder
Don Dynasty

# Smart Video CMS v1.0

Smart Video CMS adalah sistem sederhana untuk membuat link video pintar menggunakan Cloudflare Workers dan Cloudflare D1.

## Fitur MVP

- Generate smart video link
- URL menggunakan ekstensi `.mp4` sebagai tampilan saja
- Menyimpan video URL dan ads URL ke database
- Menampilkan video player berdasarkan slug

Contoh:

```
https://domain.com/A8x92LmQ.mp4
```

`.mp4` hanya bagian dari URL, bukan file video asli.

---

# Struktur Project

```
Smart-video

├── worker.js
├── schema.sql
├── wrangler.toml

├── public
│   └── dashboard.js

└── src
    ├── api.js
    ├── database.js
    ├── generator.js
    ├── router.js
    └── template.js
```

---

# Teknologi

- Cloudflare Workers
- Cloudflare D1 Database
- JavaScript ES Module

---

# Setup Database

Buat database D1:

```bash
wrangler d1 create smart-video-db
```

Masukkan `database_id` hasil command tersebut ke:

```
wrangler.toml
```

Kemudian jalankan schema:

```bash
wrangler d1 execute smart-video-db --file=schema.sql
```

---

# Local Development

Install Wrangler:

```bash
npm install -g wrangler
```

Login:

```bash
wrangler login
```

Jalankan project:

```bash
wrangler dev
```

---

# Deploy

Deploy ke Cloudflare Workers:

```bash
wrangler deploy
```

---

# Cara Menggunakan

1. Buka halaman utama:

```
https://domain.com/
```

2. Masukkan:

```
Video URL
Ads URL
```

3. Klik Generate.

4. Sistem menghasilkan:

```
https://domain.com/randomslug.mp4
```

5. Link tersebut membuka halaman player.

---

# Database

Table:

## videos

| Field | Description |
|---|---|
| id | Primary key |
| slug | URL identifier |
| video_url | Link