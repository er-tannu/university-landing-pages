# University Landing Pages - LPU & Thapar

## 🎓 Overview
Professional landing pages for LPU (Lovely Professional University) and Thapar Institute of Engineering & Technology with integrated lead form and Pipedream workflow.

## ✨ Features
- ✅ Two single-page landing pages
- ✅ Integrated lead form with validation
- ✅ Pipedream API workflow
- ✅ Mobile & Desktop responsive
- ✅ Modal for course-wise fees
- ✅ No page refresh on form submit
- ✅ SSL ready for hosting

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📝 Configuration

### Update Pipedream Endpoint
Open `src/App.jsx` and update line 110:
```javascript
const response = await fetch('YOUR_PIPEDREAM_URL_HERE', {
```

Replace `YOUR_PIPEDREAM_URL_HERE` with your actual Pipedream endpoint.

## 🌐 Deployment

### Deploy to Vercel
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod
```

## 📊 API Endpoints
See `docs/API_DOCUMENTATION.md` for complete API documentation.

## 🔧 Tech Stack
- React 18
- Vite
- Tailwind CSS
- Lucide React Icons
- Pipedream (Backend)

## 📱 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License
MIT License

## 👥 Support
For issues, please create a GitHub issue or contact support.