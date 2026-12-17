# TeachForward – The Educator Development Initiative

Website by Hidden Gems Community. **Empowering Educators. Transforming Education.**

Built with React, Vite, Tailwind CSS v4, React Router and Supabase (JavaScript).

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
cd teachforward
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

Open the address shown (usually http://localhost:5173). The pages work without Supabase, but the
forms will say that nothing was saved and admin sign in stays disabled.

## 2. Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, and click **Run**.
3. Copy the **Project URL** and the **publishable** (or legacy **anon**) key from the project's API settings into `.env`:
   ```
   VITE_SUPABASE_URL=https://abcd1234.supabase.co
   VITE_SUPABASE_ANON_KEY=your-key
   ```
   Never use the `secret` / `service_role` key. Anything starting with `VITE_` is visible to visitors.
4. Restart `npm run dev`.

### Create an administrator

1. **Authentication > Users > Add user**. Enter an email and a strong password, and mark the email as confirmed.
2. In the **SQL Editor** run, using that email:
   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
3. In the authentication sign-in settings, turn **off** "Allow new users to sign up".
4. Go to `/admin` and sign in.

To remove an admin: `delete from public.admin_users where user_id = (select id from auth.users where email = 'you@example.com');`

### Check that it works

- Submit a registration, then find it in the admin dashboard.
- Submit the same email for the same session again. You should see "already registered".
- Send a contact message and look in the **Messages** tab.
- Change a status, then delete the test entry.

## 3. Deploy on Vercel

1. Push the project to a GitHub repository (`.env` is ignored by Git).
2. In [vercel.com](https://vercel.com) choose **Add New > Project** and import the repository. Framework preset: **Vite**.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Environment Variables**.
4. Click **Deploy**. If you change the variables later, redeploy.

`vercel.json` makes page addresses such as `/about` work when refreshed.

## 4. Edit the content

| What | File |
| --- | --- |
| Email, phone, venue, social links | `src/data/site.js` |
| Sessions, dates, trainers, FAQs, benefits | `src/data/content.js` |
| Mission, vision, About text | `src/pages/About.jsx` |
| Objectives, audience, training areas | `src/pages/ProgramOverview.jsx` |
| Colours and fonts | top of `src/index.css` |
| Logo | replace `public/assets/teachforward-logo.png` |

Trainer photos: put a file in `public/` and set `photo: '/name.jpg'`.

### Before launch

- [ ] Replace the sample sessions, topics and learning methods.
- [ ] Confirm the mission, vision, objectives and audience wording.
- [ ] Add the Hidden Gems Community description, trainers and contact details.
- [ ] Answer the "To be announced" FAQs.
- [ ] Add a privacy notice (the site collects names, emails and phone numbers).

## Security notes

- Row Level Security lets visitors **only add** registrations and messages. Only users listed in `admin_users` can read, change or delete them.
- No admin email or password is stored in the code.
- The forms have a simple hidden-field spam trap. It will not stop a determined bot; for a public launch, consider a CAPTCHA checked by a Supabase Edge Function.
- The "already registered" message means someone who knows an email address could learn whether it is registered for a session. To avoid that, remove the unique index in `schema.sql` (duplicates will then be allowed).

## Folder structure

```
public/assets/     official logo
src/components/    reusable pieces (navbar, footer, cards, form fields, modal)
src/layouts/       public and admin page frames
src/pages/         one file per page; admin/ holds login and dashboard
src/hooks/         form handling and admin sign in
src/lib/           Supabase client, validation, admin database calls
src/data/          editable text content
supabase/          database schema and security rules
```
