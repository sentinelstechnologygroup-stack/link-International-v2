# Link International Trading Company v2

Modern React/Vite marketing website for Link International Trading Company LLC.


## Company Positioning

Link International Trading Company LLC is a sourcing and trade-facilitation company. The site must position LITC as a finder, connector, coordinator, and commercial facilitator.

LITC does not act as the buyer, seller, manufacturer, shipper, carrier, freight forwarder, customs broker, importer of record, or exporter of record unless expressly agreed in writing. Shipping, customs, insurance, legal, tax, and regulatory services may require qualified third-party providers.

## Tech Stack

- React 18
- Vite
- React Router
- Tailwind CSS
- Radix UI / shadcn-style components
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## QA Checklist

Before deployment, verify:

- All routes load directly and through navigation.
- Contact, buyer, and seller inquiry forms show correct fields and consent language.
- Buyer responsibility language is present where relevant.
- Legal disclaimers are present in footer, FAQ, resources, and responsibility pages.
- Mobile navigation opens, closes, and links correctly.
- Build completes without errors.
- Console is free of critical runtime errors.

## Deployment

This project is suitable for Vercel, Firebase Hosting, or another static frontend host. Deploy the output of:

```bash
npm run build
```

Vite outputs the production build to `dist/`.


# link-International-v2
