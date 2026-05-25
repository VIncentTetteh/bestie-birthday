# Dorothy Birthday Gift

A sealed Vercel birthday site for Dorothy Klutse, "Oheema D."

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configure Unlock Time

The default unlock time is `2026-05-26T00:00:00+00:00`, which is midnight in Africa/Accra.

To override locally or in Vercel:

```bash
UNLOCK_AT=2026-05-26T00:00:00+00:00
```

## Add Media

Dorothy's files from `~/Downloads/oheema_D` have already been converted into `public/media`:

- `oheema-d-01.jpg`
- `oheema-d-02.jpg`
- `oheema-d-03.jpg`
- `oheema-d-04.jpg`
- `oheema-d-05.jpg`
- `oheema-d-06.jpg`
- `oheema-d-07.jpg`
- `oheema-d-08.jpg`
- `oheema-d-09.jpg`
- `oheema-d-video.mp4`

Edit `lib/reveal.ts` to update the letter, captions, or add more memories.

## Deploy to Vercel

1. Push this project to GitHub.
2. Import it into Vercel.
3. Add `UNLOCK_AT=2026-05-26T00:00:00+00:00` in Vercel environment variables.
4. Deploy and share the Vercel URL.
