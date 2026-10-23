# Blue Black Beige - AI-Powered Digital Studio

Premium digital agency website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
# Clean old dependencies and reinstall
rm -rf node_modules .next
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Contact form

The contact form opens WhatsApp with a pre-filled project enquiry for
`+91 92881 82862`. It works without server-side email or CAPTCHA configuration, so
visitors can always send the enquiry directly. The form also includes a direct email
link for visitors who prefer email.

## Tech Stack

- **Framework:** Next.js 15+
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Playfair Display (serif) + Inter (sans)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles + design system
├── components/
│   ├── Navbar.tsx           # Sticky navbar with glass blur
│   ├── HeroSection.tsx      # Split-screen hero
│   ├── ServicesSection.tsx   # 5 service cards
│   ├── FeaturedProjects.tsx  # Project showcase
│   ├── ProcessSection.tsx    # Process timeline
│   ├── CTASection.tsx        # Call-to-action banner
│   ├── Footer.tsx            # Premium footer
│   └── ScrollReveal.tsx      # Reusable scroll animation
```
