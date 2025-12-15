# Supabase Setup Quick Checklist

## ✅ Project Setup
- [ ] Create Supabase project at https://supabase.com
- [ ] Get Project URL and Anon Key from Settings > API
- [ ] Update credentials in `dlvred-courier/src/lib/supabase.ts`

## ✅ Database Setup
- [ ] Run SQL scripts from NEW_SUPABASE_SETUP.md in SQL Editor
- [ ] Verify tables created: profiles, pricing_config, bookings, etc.
- [ ] Check default pricing data inserted

## ✅ Authentication Setup
- [ ] Enable Email provider in Authentication > Settings
- [ ] Set Site URL to `http://localhost:5173`
- [ ] Create test user: `driver@dlvred.com` / `driver123`

## ✅ Test System
- [ ] Start dev server: `npm run dev`
- [ ] Visit: http://localhost:5173/login
- [ ] Login with test credentials
- [ ] Access admin dashboard: /admin
- [ ] Test Price Commander: /admin/settings
- [ ] Test Dispatcher: /admin/bookings

## 🎯 Success Criteria
- [ ] Driver login works
- [ ] Admin dashboard loads
- [ ] Pricing settings save/load
- [ ] Booking management functional
- [ ] Mobile responsive design works

## 📱 Access Points
- **Main Site**: http://localhost:5173
- **Driver Login**: Footer → Driver Login
- **Admin Dashboard**: http://localhost:5173/admin
- **Price Commander**: http://localhost:5173/admin/settings
- **Dispatcher**: http://localhost:5173/admin/bookings

## 🆘 Troubleshooting
- **"Failed to fetch"**: Check Supabase project is active
- **Login fails**: Verify auth is enabled and user exists
- **No data**: Ensure SQL scripts ran successfully
- **CORS errors**: Check Site URL in auth settings