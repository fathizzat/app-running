# Projek Lari

A modern running tracker built with **Next.js 14 App Router**, **Tailwind CSS**, and **Supabase**.

## Fitur

- Dashboard sesi lari dengan ringkasan total jarak, total waktu, dan rata-rata pace.
- Tambah sesi baru dari modal form.
- Edit dan hapus sesi lari.
- Desain responsive dengan tema gelap dan aksen neon hijau/blue.

## Setup

1. Salin `.env.example` menjadi `.env.local`.
2. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Supabase Table Schema

Jalankan SQL berikut di Supabase:

```sql
create table runs (
  id bigint generated always as identity primary key,
  date date not null,
  distance numeric not null,
  duration integer not null,
  pace text not null,
  notes text,
  created_at timestamp with time zone default now()
);
```

## Deploy

- `npm run build`
- `npm start`

Platform yang direkomendasikan:
- Vercel
- Render

## Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```
