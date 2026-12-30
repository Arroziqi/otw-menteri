import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tabel = z.object({ kolom: z.array(z.string()), baris: z.array(z.array(z.string())) });
const teks = z.array(z.string()).min(1);

const materi = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/materi' }),
  schema: z.object({
    modul: z.string(), judul: z.string(), kompetensi: z.string(), status: z.enum(['draf', 'terverifikasi']),
    tujuan: teks, peta: teks, jebakan: teks, ringkasan: teks,
    bagian: z.array(z.object({ judul: z.string(), label: z.enum(['Resmi', 'Pendalaman']), paragraf: z.array(z.string()).optional(), butir: z.array(z.string()).optional(), tabel: tabel.optional(), rujukan: z.array(z.number()).min(1) })),
    sumber: z.array(z.object({ id: z.number(), judul: z.string(), url: z.url(), diakses: z.string() })).min(1),
  }).refine((m) => m.bagian.every((b) => b.rujukan.every((r) => m.sumber.some((s) => s.id === r))), 'rujukan tidak ada di daftar sumber'),
});

const opsi = z.object({ A: z.string(), B: z.string(), C: z.string(), D: z.string(), E: z.string() });
const n = z.number().int().min(1).max(5);
const soal = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/soal' }),
  schema: z.object({
    judul: z.string(), menit: z.number(),
    soal: z.array(z.object({
      id: z.coerce.string(), tes: z.enum(['TWK', 'TIU', 'TKP']), modul: z.coerce.string(), kompetensi: z.string(),
      tingkat: z.enum(['dasar', 'aplikasi', 'hots']), soal: z.string(), opsi,
      kunci: z.enum(['A', 'B', 'C', 'D', 'E']).optional(), nilai: z.object({ A: n, B: n, C: n, D: n, E: n }).optional(),
      alasan: opsi, sumber: z.string(),
    }).refine((s) => (s.tes === 'TKP' ? s.nilai : s.kunci), 'TKP butuh nilai; TWK/TIU butuh kunci').refine((s) => s.tes !== 'TKP' || new Set(Object.values(s.nilai ?? {})).size === 5, 'nilai TKP harus 1–5 masing-masing sekali')),
  }),
});

export const collections = { materi, soal };
