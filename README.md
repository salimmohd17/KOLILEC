# KOLILEC Website

A responsive React + Vite + Tailwind CSS website for KOLILEC (Kwale Open Literacy, Innovation and Livelihood Empowerment CBO).

## Technology
- React 18+
- Vite
- Tailwind CSS 3
- Lucide React icons
- Plain CSS for the custom visual system and responsive layouts

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this ZIP and open the `kolilec-website` folder in VS Code.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` directory. Deploy that directory to Vercel, Netlify, Cloudflare Pages or another static hosting provider. For Vercel, the framework preset can be Vite, build command `npm run build`, output directory `dist`.

## Project structure

```text
kolilec-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── data/
│   │   └── content.js       # Programme, team and FAQ content
│   ├── components/          # Reserved for future reusable components
│   ├── App.jsx              # Website sections and interactions
│   ├── main.jsx             # React entry point
│   └── styles.css           # Tailwind directives and custom responsive styles
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## Included sections and interactions
- Responsive navigation and mobile menu
- Hero section and impact snapshot
- About, vision, mission and organizational values
- House of Voices, Artika and Watu Wote Soko programme cards
- HINT Connect overview and enquiry action
- Watu Wote Soko marketplace introduction
- Community testimonial and storytelling section
- Team directory
- Expandable FAQ accordion
- Contact form with validation that opens the visitor's configured email application
- Footer with contact information and navigation

## Important implementation notes

### Contact form
The contact form currently uses a `mailto:` action. It prepares a message in the visitor's email application; it does not save submissions to a database or send them silently. For production lead capture, connect it to a backend/API or a form service and add spam protection.

### HINT Connect
The website introduces HINT Connect and directs visitors to KOLILEC for current access details. A verified public HINT Connect application URL was not available in the supplied brief or public research, so the site does not invent one. Replace the enquiry link with the official application URL once KOLILEC confirms it.

### Social media
The brief names Facebook, X and Instagram but does not provide verified profile URLs. Public searches during this build did not surface profiles that could be confidently verified as official KOLILEC accounts. Add the official profile URLs in the footer when confirmed. No unverified account links have been fabricated.

### Images and fonts
The visual prototype uses remotely hosted Unsplash image URLs and Google Fonts. Internet access is required for those remote assets. Replace the sample imagery with KOLILEC-owned photographs and obtain permission before publishing identifiable community members. For a fully self-hosted deployment, download licensed images into `public/images/` and update the image paths.

### Content accuracy
The impact figures (157 beneficiaries, 3 projects, 7 workshops and 12 success stories), programme descriptions, team names and contact details are based on the information supplied by KOLILEC and its currently indexed website. Treat the figures as supplied organizational claims and update them when the organization publishes new verified data. Team portraits are intentionally represented by initials rather than invented photographs.

## Research and design references
The site structure and editorial approach were informed by public-facing material from:
- KOLILEC: https://kolilec.org/ — organization description, programmes, values, team, impact snapshot and contact details.
- SHOFCO: https://www.shofco.org/our-impact/ — clear impact metrics and community network framing.
- CorpsAfrica: https://www.corpsafrica.org/impact/ — community ownership, local problem-solving and project stories.
- Africa Youths for Change and Productivity: https://www.aycp.net/ — youth-led community action and thematic clarity.
- PAFID Kenya: https://pafidkenya.org/ — programme architecture, evidence and field storytelling.

These references informed general information architecture and storytelling principles only. This website uses an original KOLILEC-focused layout and content.

## Before going live
- Replace the sample photos with approved KOLILEC field photographs.
- Confirm the official social media profile URLs and add them to the footer.
- Confirm the public HINT Connect URL and update the CTA.
- Confirm the privacy notice URL/content and link it from the contact form.
- Decide whether contact enquiries should go to email, a database-backed API or a form service.
- Review impact figures, programme details, staff titles and office hours with KOLILEC.
- Add analytics and Search Console after domain deployment, with an appropriate privacy notice.
