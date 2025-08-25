
# The 7 Motivational Giftings of the Father

A comprehensive web application for exploring and assessing the 7 Motivational Giftings based on biblical principles. This modern, interactive platform helps users discover their spiritual gifts and understand their personality archetypes.

## Features

- **Interactive Assessment**: 14-question assessment tool to identify motivational giftings
- **7 Spiritual Gifts**: Detailed pages for each motivational gifting:
  - The Perceiver (Gift of Prophecy)
  - The Server (Gift of Service)  
  - The Teacher (Gift of Teaching)
  - The Exhorter (Gift of Encouragement)
  - The Giver (Gift of Giving)
  - The Ruler (Gift of Leadership)
  - The Compassion Person (Gift of Mercy)

- **35 Personality Archetypes**: Complete personality archetype system with detailed descriptions
- **Conflict Resolution Profiles**: Detailed conflict management strategies for each gift
- **Modern UI/UX**: Clean, professional design with gift-specific color schemes
- **Authentication System**: User accounts and secure assessment storage
- **Responsive Design**: Optimized for desktop and mobile devices

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Authentication**: NextAuth.js with PostgreSQL
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand
- **Forms**: React Hook Form with Yup validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/motivational-giftings.git
cd motivational-giftings
```

2. Install dependencies:
```bash
cd app
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database and authentication configuration:
```
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

4. Set up the database:
```bash
yarn prisma generate
yarn prisma db push
yarn prisma db seed
```

5. Run the development server:
```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
app/
├── components/          # Reusable UI components
├── pages/              # Next.js pages and API routes
│   ├── api/            # API endpoints
│   ├── gifts/          # Individual gift pages
│   └── assessment/     # Assessment functionality
├── prisma/             # Database schema and migrations
├── public/             # Static assets and logos
├── styles/             # Global styles
└── types/              # TypeScript type definitions
```

## Assessment System

The application includes a comprehensive 14-question assessment that:
- Evaluates users across all 7 motivational giftings
- Provides detailed personality archetype results
- Offers conflict resolution strategies
- Maintains assessment state during navigation
- Stores results for authenticated users

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Based on "The 7 Motivational Giftings of the Father" teaching
- Built with modern web technologies for optimal user experience
- Designed for churches, schools, and personal development
