# PrintCraft - 3D Printing E-Commerce Website

A modern e-commerce website for custom 3D printing services targeting the North American market.

## Features

- 🛍️ Product catalog with category filtering
- 📦 Custom 3D file upload with instant pricing
- 🛒 Full shopping cart and checkout flow
- 📱 Responsive design (mobile-first)
- 🎨 3D model viewer (Three.js)
- 💳 Payment integration ready (Stripe)
- 👤 User account management

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **3D Viewer**: Three.js
- **State Management**: Zustand
- **Deployment**: Vercel

## Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Deployment to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/printcraft-3d.git
   git push -u origin main
   ```

2. **Deploy via Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and deploy

3. **Environment Variables (Production)**
   Add these in Vercel dashboard → Settings → Environment Variables:
   ```
   STRIPE_PUBLIC_KEY=pk_live_xxxxx
   STRIPE_SECRET_KEY=sk_live_xxxxx
   DATABASE_URL=your_postgres_connection_string
   ```

## Project Structure

```
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── context/          # React context providers
│   ├── data/             # Static data (products)
│   └── store/            # Zustand stores
├── public/               # Static assets
└── package.json
```

## Pages

- `/` - Homepage
- `/products` - Product catalog
- `/products/[id]` - Product detail
- `/custom` - Custom 3D print upload
- `/cart` - Shopping cart
- `/checkout` - Checkout flow
- `/account` - User account
- `/materials` - Materials guide
- `/how-it-works` - How it works

## License

MIT