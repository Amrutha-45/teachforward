# 🎓 TeachForward – The Educator Development Initiative

### Empowering Educators. Transforming Education.

**TeachForward** is an educator development initiative by **Hidden Gems Community**, designed to empower educators through professional development, training opportunities, and collaborative learning.

The platform provides information about the initiative, training sessions, program objectives, and educator registration. It also includes an administrative dashboard to manage registrations and contact messages.

---

## 🌟 Features

- **Home Page** – Introduction to the TeachForward initiative.
- **About Us** – Mission, vision, and information about the initiative.
- **Program Overview** – Training objectives, target audience, and training areas.
- **Training Sessions** – Information about sessions, trainers, dates, and learning opportunities.
- **Educator Registration** – Allows educators to register for training sessions.
- **Contact Us** – Enables users to send inquiries and messages.
- **Admin Dashboard** – Manage educator registrations and contact messages.
- **Admin Authentication** – Secure administrator sign-in.
- **Responsive Design** – Accessible across different screen sizes.
- **Supabase Integration** – Authentication and database management.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive design |
| React Router | Client-side navigation |
| JavaScript | Application functionality |
| Supabase | Authentication and database |
| PostgreSQL | Data storage |
| Git & GitHub | Version control and collaboration |
| Vercel | Deployment |

---

## 🔄 Project Workflow

1. Visitors access the TeachForward website.
2. They explore the initiative, program overview, and training sessions.
3. Educators register for available sessions.
4. Registration details are stored in the Supabase database.
5. Visitors can submit inquiries through the Contact Us form.
6. Administrators sign in through the Admin Portal.
7. Administrators manage registrations and contact messages through the dashboard.

---

## 🗂️ Project Structure

```text
teachforward/
│
├── public/
│   └── assets/
│       └── teachforward-logo.png
│
├── src/
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Public and admin layouts
│   ├── pages/            # Website pages
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Supabase client and utilities
│   ├── data/              # Website content
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
│
├── supabase/
│   └── schema.sql         # Database schema and security rules
│
├── .env.example           # Environment variable template
├── package.json
├── vercel.json
└── README.md
```

---


## 🚀 Deployment

TeachForward can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework preset.
4. Configure the Supabase environment variables.
5. Click Deploy.

The website will be accessible through a public deployment URL.

---

## 🔐 Security

- Supabase Row Level Security (RLS) is used to protect registration and message data.
- Administrative access is restricted to authorized users.
- Environment variables are used for Supabase configuration.
- Secret and service role keys must never be exposed in frontend code.
- Database access is controlled through Supabase security policies.

---

## 🎯 Project Objective

The primary objective of TeachForward is to support educator development by providing access to professional learning opportunities, training sessions, and educational resources through a centralized web platform.

---

## 👥 About

**TeachForward – The Educator Development Initiative**

Developed by **Hidden Gems Community**

*Empowering Educators. Transforming Education.*

---

## 🌱 Future Enhancements

- Enhanced educator learning resources
- Expanded training programs
- Improved registration experience
- Additional administrative features
- More interactive educator engagement

---

⭐ If you find this project meaningful, consider giving the repository a star!
