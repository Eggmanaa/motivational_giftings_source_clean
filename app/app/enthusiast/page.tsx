

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Users, Heart, Lightbulb, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Enthusiast',
  subtitle: 'The Gift of Encouragement',
  nextGift: { name: 'The Host', path: '/host' },
  prevGift: { name: 'The Erudite', path: '/erudite' },
  logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
  colors: {
    primary: 'bg-rose-400',
    secondary: 'bg-rose-500',
    accent: 'bg-rose-600',
    light: 'bg-rose-50',
    text: 'text-rose-900',
    gradient: 'from-rose-400 to-rose-600'
  },
  metaphor: {
    title: 'The Magnet',
    description: 'The magnet represents the natural ability to attract and connect people through positive energy and genuine care. Like a magnet that draws metal filings into alignment, those with the gift of encouragement have a remarkable ability to draw people together and align them toward common goals.',
    icon: Users
  },
  profileSummary: 'The Enthusiast operates under a divine mandate to champion the potential in others and foster meaningful connections. They are natural connectors and motivators, driven by a genuine love for people and an unshakeable belief in their capacity to grow and succeed.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to encourage, then give encouragement."',
    '1 Thessalonians 5:11 - "Therefore encourage one another and build each other up, just as in fact you are doing."'
  ],
  descriptiveWords: ['Enthusiastic', 'Rallying', 'Expressive', 'Affirming', 'Motivational', 'Interpersonal'],
  coreFramework: {
    question: 'Are we building a bond?',
    questionDescription: 'The Enthusiast instinctively evaluates situations based on their potential for creating meaningful connections and positive relationships. They naturally think in terms of building bridges and fostering unity.',
    energizer: 'Positive Connection',
    energizerDescription: 'Enthusiasts are energized by being around positive, growth-minded people who share their optimism and desire for meaningful relationships. They thrive in environments of mutual encouragement.',
    drive: 'Relational Unity',
    driveDescription: 'They are compelled to create environments where people feel valued, connected, and motivated to reach their potential. Their greatest joy comes from seeing others succeed and relationships flourish.'
  },
  strengths: [
    {
      title: 'Natural Motivational Ability',
      description: 'They possess an extraordinary gift for inspiring others and helping them believe in their own potential and possibilities.'
    },
    {
      title: 'Relationship Building',
      description: 'They excel at creating meaningful connections between people and fostering environments of trust and collaboration.'
    },
    {
      title: 'Positive Energy',
      description: 'They bring an infectious optimism and enthusiasm that lifts the spirits of those around them and creates positive momentum.'
    },
    {
      title: 'Ability to See Potential',
      description: 'They have a remarkable ability to see the best in people and help them recognize and develop their own gifts and capabilities.'
    }
  ],
  challenges: [
    {
      title: 'Avoiding Difficult Conversations',
      description: 'Their desire to maintain positive relationships can lead them to avoid necessary but challenging conversations.'
    },
    {
      title: 'Over-Optimism',
      description: 'Their positive outlook can sometimes lead them to overlook real problems or minimize legitimate concerns.'
    },
    {
      title: 'People-Pleasing Tendencies',
      description: 'They may struggle to set boundaries or make decisions that might disappoint others, even when those decisions are necessary.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Raw Truth vs. Positive Harmony' },
    { gift: 'Servant', conflict: 'Task Focus vs. Relationship Focus' },
    { gift: 'Erudite', conflict: 'Relationship vs. Research' },
    { gift: 'Lover', conflict: 'Optimism vs. Realistic Empathy' },
    { gift: 'Strategist', conflict: 'Present Relationships vs. Future Goals' },
    { gift: 'Host', conflict: 'Emotional Connection vs. Resource Management' }
  ],
  leadershipStyle: {
    title: 'Inspirational Connector',
    description: 'Encouragement-oriented leaders inspire through relationships and positive vision.',
    characteristics: ['Motivational Leadership', 'Team Building', 'Positive Culture Creation', 'Relationship-Focused', 'Inspirational Communication']
  },
  interactions: [
    'Appreciate their efforts to maintain positive relationships and team morale.',
    'Help them balance optimism with realistic assessment of challenges.',
    'Support them in having difficult conversations when necessary.',
    'Value their ability to see potential in others and build strong teams.'
  ],
  archetypes: [
    {
      name: 'The Insightful Inspirer',
      description: 'This archetype combines inspirational encouragement with transformational vision and intellectual depth, creating leaders who can both understand complex truths and motivate others to embrace necessary change with enthusiasm and wisdom.'
    },
    {
      name: 'The Galvanizing Leader',
      description: 'Blending inspirational motivation with prophetic vision and strategic direction, this archetype rallies teams toward transformational goals through both passionate encouragement and systematic planning.'
    },
    {
      name: 'The Engaging Mentor',
      description: 'This archetype merges inspirational encouragement with intellectual depth and strategic thinking, creating mentors who guide others through both scholarly wisdom and motivational leadership.'
    },
    {
      name: 'The Joyful Benefactor',
      description: 'Combining inspirational encouragement with practical service and generous resource sharing, this archetype serves others through both faithful work and joyful, generous provision of support and resources.'
    },
    {
      name: 'The Compassionate Agitator',
      description: 'This archetype blends inspirational encouragement with merciful love and transformational vision, bringing change through passionate advocacy tempered by deep compassion and prophetic insight.'
    },
    {
      name: 'The Devoted Caretaker',
      description: 'Merging inspirational encouragement with merciful love and practical service, this archetype cares for others through both dedicated work and compassionate, encouraging support.'
    },
    {
      name: 'The Affectionate Counselor',
      description: 'This archetype combines inspirational encouragement with merciful love and intellectual depth, counseling others through both scholarly wisdom and deep emotional care and encouragement.'
    },
    {
      name: 'The Lavish Celebrant',
      description: 'Blending inspirational encouragement with merciful love and generous resource deployment, this archetype creates joyful celebrations and experiences that both encourage and provide loving, generous support.'
    },
    {
      name: 'The Encouraging Shepherd',
      description: 'This archetype merges inspirational encouragement with merciful love and strategic leadership, guiding others through both systematic planning and compassionate, motivational care.'
    },
    {
      name: 'The Practical Pioneer',
      description: 'Combining inspirational encouragement with transformational vision and practical service, this archetype pioneers new paths through both prophetic insight and encouraging, faithful action.'
    },
    {
      name: 'The Generous Pioneer',
      description: 'This archetype blends inspirational encouragement with transformational vision and wise resource management, pioneering change through both prophetic insight and joyful, generous investment.'
    },
    {
      name: 'The Meticulous Motivator',
      description: 'Merging inspirational encouragement with intellectual depth and practical service, this archetype motivates others through both scholarly precision and encouraging, excellent work.'
    },
    {
      name: 'The Prudent Mentor',
      description: 'This archetype combines inspirational encouragement with intellectual depth and wise resource management, mentoring others through both scholarly wisdom and generous, encouraging investment in their development.'
    },
    {
      name: 'The Inspirational Implementer',
      description: 'Blending inspirational encouragement with strategic planning and practical service, this archetype implements systematic change through both organized work and inspiring, motivational action.'
    },
    {
      name: 'The Kingdom Cultivator',
      description: 'This archetype merges inspirational encouragement with strategic leadership and wise resource management, cultivating growth through both systematic stewardship and joyful, encouraging investment.'
    }
  ],
  commission: 'Acts 4:36: "Joseph, a Levite from Cyprus, whom the apostles called Barnabas (which means \"son of encouragement\")."'
}

export default function EnthusiastPage() {
  return <GiftLayout gift={giftData} />
}

