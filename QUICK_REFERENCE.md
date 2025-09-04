# 🚀 QUICK REFERENCE - Avontade Workforce Platform

## ⚡ Essential Commands (Copy-Paste)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview

# 5. Start with network access
npm run dev -- --host
```

## 🌐 Access URLs

- **Local Development**: `http://localhost:5173/`
- **Production Preview**: `http://localhost:4173/`
- **Network Access**: `http://[YOUR-IP]:5173/`

## 📱 Application Tabs

1. **Dashboard** - Workforce metrics & analytics
2. **Skills Analysis** - AI readiness assessment
3. **Employee Profiles** - Individual skill tracking
4. **AI Consultant** - Intelligent recommendations
5. **Add Employee** - Dynamic employee addition
6. **Add Department** - Department management
7. **About Us** - Company landing page

## 🔧 Troubleshooting

```bash
# Port conflict
npm run dev -- --port 3000

# Dependencies issue
rm -rf node_modules package-lock.json && npm install

# TypeScript errors
npx vite build --mode production
```

## ✅ Success Checklist

- [ ] Server starts without errors
- [ ] App opens in browser
- [ ] All tabs work
- [ ] Logo displays
- [ ] Forms work
- [ ] Data appears everywhere
- [ ] CSV exports work

---

*For complete guide, see: DEPLOYMENT_GUIDE.md*
