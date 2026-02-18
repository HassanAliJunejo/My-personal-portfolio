# Personal Portfolio — Hassan Ali Junejo

AI Engineer & Full-Stack Developer portfolio built with Next.js and Tailwind CSS.

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```
personal-portfolio/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills section
│   ├── Projects.tsx    # Case studies
│   ├── Services.tsx    # Services section
│   └── Footer.tsx      # Footer with contact
├── public/
│   └── profile.jpg     # Profile image (add your own)
└── [config files]
```

## Customization

1. **Contact Info**: Update email and links in `Footer.tsx` and `Hero.tsx`
2. **Profile Image**: Replace `public/profile.jpg` with your headshot
3. **Location**: Update location text in `Footer.tsx`
4. **Social Links**: Update LinkedIn and GitHub URLs in `Footer.tsx`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (recommended)

## License

MIT
