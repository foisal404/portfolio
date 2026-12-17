# Foisal Ahmmed Shagor | Portfolio

A personal software engineering portfolio built with Next.js, React, and TypeScript. The homepage uses a responsive bento layout to present projects, experience, links, and a technology stack.

## Run locally

Use Node.js 20.9 or later and npm. From the project root, run

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Contact email

The homepage contact form uses Nodemailer and Gmail SMTP. Set the recipient in [data/contact.json](data/contact.json).
Set these server environment variables in `.env.local` for development or in your production host:

```dotenv
GMAIL_SMTP_USER=your-sending-address@gmail.com
GMAIL_APP_PASSWORD=your-google-app-password
```

Use a Google app password for the sending account. [Google app password setup](https://support.google.com/accounts/answer/185833)

## Booking link

Set `ui.booking.href` in [data/contact.json](data/contact.json) to your public Cal.com booking link. With an empty link, the button opens the contact form for a call request.

## Update the portfolio

| Content | Where to edit |
| --- | --- |
| Homepage layout and card order | [`app/page.tsx`](app/page.tsx) |
| Intro and project summary | [`app/components/home`](app/components/home) |
| Featured projects, technology stacks, and live or GitHub links | [`data/projects.json`](data/projects.json) |
| Work history, featured role, and years-of-experience badge | [`data/experience.json`](data/experience.json) |
| Technology tiles and the full skills list | [`technology-card.tsx`](app/components/home/technology-card.tsx) |
| Social and CV links, contact form copy, and recipient | [`data/contact.json`](data/contact.json) |
| Portrait and image settings | [`portrait-card.tsx`](app/components/home/portrait-card.tsx) and [`public/assets`](public/assets) |
| Projects, About, Experience, Problem-Solving & Awards, and Blog pages | [`app/[section]/page.tsx`](app/%5Bsection%5D/page.tsx) |
| 404 page text and Home link | [`data/not-found.json`](data/not-found.json) |
| Coding platform links and awards | [`data/problem-solving.json`](data/problem-solving.json) |
| Colors, hover styles, and responsive layout | [`app/globals.css`](app/globals.css) |

The Technology Stack card uses the order in `technology-card.tsx` for its preview. When there are at least eight skills, the card shows the first seven and a **More** tile that opens the full list.
