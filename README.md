# Accredian Enterprise Page Clone

A responsive enterprise learning platform clone built using Next.js and Tailwind CSS.  
The project recreates the Accredian Enterprise landing page with a clean UI, reusable components, responsive design, smooth navigation, and API integration.

## 🚀 Features

- Fully responsive design (Desktop + Mobile)
- Navigation menu and footer
- Hero section with CTA
- Trusted companies section
- Statistics section
- Why Choose Us section
- Learning programs showcase
- Student testimonials
- FAQ section
- Contact / Lead capture form
- Experts section using API integration
- Dynamic data fetching from DummyJSON API
- Reusable React components

---

## 🛠️ Tech Stack

- Next.js (App Router)
- React.js
- TypeScript
- Tailwind CSS
- DummyJSON API
- Git & GitHub
- Vercel

---

## 🔗 API Integration

The project integrates a mock API to fetch expert details dynamically.

API Used:

The API provides:

- Expert names
- Profile images
- Company details
- Email information

The data is fetched using React hooks:

- useState
- useEffect

---

## 📂 Project Structure
accredian-enterprise-clone

├── app
│ ├── page.tsx
│ └── layout.tsx
│
├── components
│ ├── Navbar
│ ├── Hero
│ ├── Experts
│ ├── Footer
│ └── Other reusable sections
│
├── public
│ └── images
│
├── package.json
└── README.md


---

# ⚙️ Setup Instructions

## Clone Repository

```bash
git clone https://github.com/harshkumar7822/accredian-enterprise-clone.git

Navigate into Project
cd accredian-enterprise-clone
Install Dependencies
npm install
Run Development Server
npm run dev

Open browser:

http://localhost:3000


💡 Approach Taken
Studied the Accredian Enterprise website layout and divided it into multiple sections.
Created reusable React components for better code organization.
Built the application using Next.js App Router.
Used Tailwind CSS for responsive and modern styling.
Implemented smooth navigation between sections.
Integrated DummyJSON API to display dynamic expert information.
Tested the website on different screen sizes and fixed UI issues.


🤖 AI Usage Explanation

AI tools were used during development to improve productivity and problem-solving.

Where AI Helped:
Understanding Next.js App Router and component structure.
Getting ideas for UI sections and layouts.
Debugging errors during development.
Improving code organization.
Creating README documentation structure.
Manual Improvements:
Customized the generated code according to assignment requirements.
Modified UI designs and styling manually.
Integrated API functionality manually.
Tested responsiveness and fixed layout issues.
Improved component structure and readability.


🔮 Improvements With More Time
Add user authentication.
Connect contact form with backend API.
Store form data in a database.
Add admin dashboard.
Add course enrollment functionality.
Add more animations and interactions.
Build a complete learning management system.


👨‍💻 Author

Harsh Kumar

B.Tech Computer Science Engineering



