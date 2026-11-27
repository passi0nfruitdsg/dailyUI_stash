# STASH — Daily UI Onboarding & Signup Prototype

Interactive, hyper-realistic prototype built directly from the Doop canvas designs and Figma token variables (`Mode 1.tokens.json`).

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS + Custom Design Tokens (Foundation Bronze, Rust Brown, Dark Garnet, Neutrals, Whites)
- **Typography:** Mona Sans Condensed (Headings), Jost (Body & Labels), Arimo (CTAs)
- **Motion:** Framer Motion (Apple-grade spring physics, slide transitions, micro-interactions)
- **Icons:** Exact inline SVGs extracted from the Doop canvas frames

## Screens Included
1. **Frame `rNdfX-mrgh` (Splash Screen):**
   - Bottom-aligned entry view
   - Social auth buttons (Apple, Google) with exact padding and SVGs
   - Pill divider
   - Primary bronze "Sign Up with Email" CTA
2. **Frame `Jt9KwR9Qth` (Create Account):**
   - Back navigation
   - Form fields: First name, Email address, Postal / ZIP Code, Password with eye visibility toggle
   - Exact token backgrounds (`rgb(251, 243, 235)` container, `rgb(254, 254, 248)` input)
   - Terms disclaimer
   - Primary "Create Account" CTA + "Already have an account? Log in" switcher
3. **Frame `lxc1s1sAhq` (Welcome Back / Log In):**
   - Back navigation
   - Email and Password fields with visibility toggle
   - Primary "Log in" CTA + "Don't have an account? Create Account" switcher
4. **Frame `H1jZ7aueMg` (Confirmation / "You're In!"):**
   - Top dismiss close icon (✕)
   - "You're in!" headline and subtext
   - "What's Next?" section:
     - Expandable Thursday Night Lookbook card
     - Starting radius card
   - "Near you?" section with Wicker Park Estate card and distance tags
   - "Set Up Your Search Filters" & "Browse This Weekend's Map" CTAs

## How to Run

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

- Switch between **Device Simulator** (with hardware bezel and dynamic island) and **Canvas Overview** (all 4 screens side-by-side).
- Click any screen in Canvas Overview to jump straight into testing it interactively.

