<div align="center">

# ContentROI Calc

**Calculator proving low-view content can generate high SaaS revenue**

![React](https://img.shields.io/badge/React-333?style=flat-square) ![Recharts](https://img.shields.io/badge/Recharts-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

SaaS founders believe YouTube only works with thousands of views, missing the high-intent low-volume opportunity

## Who Is This For?

Indie hackers and SaaS founders doing content marketing


## Inspiration & Source

This product was built to address **real user needs** discovered from community feedback:

- **r/SaaS**: [My YouTube videos get 100 views. They generate $12,000/month.](https://reddit.com/r/SaaS/comments/1r4ndvt/my_youtube_videos_get_100_views_they_generate/) (292 upvotes, 125 comments)
- **r/SaaS**: [Drop your SaaS, I’ll give you marketing advice, for free.](https://reddit.com/r/SaaS/comments/1r4flpp/drop_your_saas_ill_give_you_marketing_advice_for/) (118 upvotes, 591 comments)

> Built because real people asked for it.


## Features

- **Input: views, CTR, trial conversion, and price**
- **Real-time MRR projection vs ad spend equivalent**
- **Break-even timeline calculator**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React | Core dependency |
| Recharts | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-contentroi-calc.git
cd mvp-contentroi-calc
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Input: views, CTR, trial conversion, and price**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Real-time MRR projection vs ad spend equivalent**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Break-even timeline calculator**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
