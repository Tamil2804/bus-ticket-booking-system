# Bus Ticket Booking System 🚌

A full-stack bus reservation web application with **AI Smart Picks** — an explainable recommendation engine that ranks buses by rating, price value, amenities, seat availability, and journey duration, and shows the reason behind every recommendation.

## ✨ Features
- Search buses by source, destination, and date
- **AI Smart Picks:** top 3 recommended buses with a match score (0–100) and reasons like "Top rated", "Lowest price", "Fastest journey"
- Filters for price range and bus type (AC / Non-AC / Sleeper / Semi-Sleeper)
- User authentication (sign up / login) with Firebase Auth
- Booking flow with payment process, saved to Firestore
- Offers page and user profile with booking history
- Responsive UI built with Tailwind CSS and shadcn/ui components

## 🛠️ Tech stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router
- **Backend services:** Firebase Authentication, Cloud Firestore
- **AI feature:** Explainable scoring-based recommendation engine (`src/lib/recommendation.ts`)

## 🤖 How the AI recommendation works
Each bus is scored out of 100:
| Factor | Weight |
|---|---|
| Passenger rating | 35 |
| Price value vs. other buses | 25 |
| Amenities | 15 |
| Seat availability | 15 |
| Journey duration | 10 |

The highest-scoring buses are shown as Smart Picks together with human-readable reasons, so users understand *why* a bus is recommended.

## 🚀 Getting started
```bash
# Clone the repository
git clone https://github.com/Tamil2804/bus-ticket-booking-system.git
cd bus-ticket-booking-system

# Install dependencies
npm install

# Configure Firebase
cp .env.example .env
# Fill in your Firebase project values in .env

# Run the development server
npm run dev
```

## 📂 Project structure
```
src/
├── components/     # BusCard, BusList, SearchForm, SmartPicks, PaymentProcess...
│   └── ui/         # shadcn/ui components
├── contexts/       # AuthContext (Firebase Auth)
├── data/           # Bus data and types
├── lib/            # firebase.ts, recommendation.ts (AI scoring)
└── pages/          # Index, Buses, Offers, Login, SignUp, Profile, Contact
```

## 📚 What I learned
- Building a complete booking flow with authentication and a cloud database
- Designing an explainable recommendation system and integrating it into the UI
- Component-based architecture with React + TypeScript
- Keeping secrets safe with environment variables

## 👤 Author
**Tamilarasan G** — Associate Software Engineer | AI/ML • Python • Java • Node.js
LinkedIn: https://www.linkedin.com/in/tamilarasan-g-07516935b · GitHub: https://github.com/Tamil2804
