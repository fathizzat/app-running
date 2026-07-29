# Projek Lari

A modern running tracker built with **Next.js 14 App Router**, **Tailwind CSS**, and **PostgreSQL** via Prisma.

## Fitur

- Dashboard sesi lari dengan ringkasan total jarak, total waktu, dan rata-rata pace.
- Tambah sesi baru dari modal form.
- Edit dan hapus sesi lari.
- Desain responsive dengan tema gelap dan aksen neon hijau/blue.

## Setup

1. Salin `.env.example` menjadi `.env.local`.
2. Isi `DATABASE_URL` dengan koneksi PostgreSQL Anda.
3. Jalankan:

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Buka `http://localhost:3000`.

## PostgreSQL Table Schema

Prisma akan membuat tabel secara otomatis dengan `npx prisma db push` berdasarkan model berikut:

```prisma
model Run {
  id        Int      @id @default(autoincrement())
  date      DateTime
  distance  Float
  duration  Int
  pace      String
  notes     String?
  createdAt DateTime @default(now())
}
```

## Deploy

- `npm run build`
- `npm start`

Platform yang direkomendasikan:
- Vercel
- Render

## Environment Variables

Create `.env.local` with:

```bash
DATABASE_URL="postgresql://postgres.kqrcguomrmtlnuorchlg:[YOUR-PASSWORD]@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
```

Use `DIRECT_URL` only if you need session-mode access for migrations.
