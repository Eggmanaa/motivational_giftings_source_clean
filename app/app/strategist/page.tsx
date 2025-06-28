
'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Compass, Target, Users, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Strategist',
  subtitle: 'The Gift of Leadership',
  nextGift: { name: 'The Lover', path: '/lover' },
  prevGift: { name: 'The Host', path: '/host' },
  logoPath: '/The Strategist The Gift of Leadership Logo.png',
  colors: {
    primary: 'bg-[#c2c1be]',
    secondary: 'bg-[#121212]',
    accent: 'bg-[#4c4a4a]',
    light: 'bg-gray-50',
    text: 'text-[#121212]',
    gradient: 'from-[#c2c1be] to-[#4c4a4a]'
  },
  metaphor: {
    title: 'The Ship\'s Helm',
    description: 'The ship\'s helm represents the power to set direction and navigate toward a destination. Like a skilled captain who can read the winds, currents, and stars to guide a vessel safely to port, those with the gift of leadership have the ability to see the path forward and guide others toward meaningful destinations.',
    icon: Compass
  },
  profileSummary: 'The Strategist carries a divine capacity to see future possibilities and architect the systems required to make them reality. They are organizational builders who think in terms of long-term impact, sustainable growth, and systematic development of people and processes.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to lead, do it diligently."',
    'Proverbs 29:18 - "Where there is no vision, the people perish."'
  ],
  descriptiveWords: ['Decisive', 'Goal-oriented', 'Authoritative', 'Systematic', 'Developmental', 'Architectural'],
  coreFramework: {
    question: 'Where are we going, and what is the best way to get there?',
    questionDescription: 'The Strategist instinctively evaluates current direction and develops comprehensive plans to reach meaningful destinations. They see both the big picture and the step-by-step process needed to achieve long-term goals.',
    energizer: 'Vision Clarity',
    energizerDescription: 'Strategists are energized by clear vision and the opportunity to build systems that will create lasting impact. They thrive when they can see progress toward meaningful, long-term objectives.',
    drive: 'Strategic Direction',
    driveDescription: 'They are compelled to provide direction and create sustainable systems that will enable others to succeed long-term, building organizational capacity and developing people to reach their full potential.'
  },
  strengths: [
    {
      title: 'Visionary Thinking',
      description: 'They have the ability to see future possibilities and opportunities that others miss, thinking beyond immediate circumstances to long-term potential.'
    },
    {
      title: 'Systems Building',
      description: 'They excel at creating organizational structures, processes, and systems that enable sustained growth and effectiveness over time.'
    },
    {
      title: 'People Development',
      description: 'They have a natural ability to see potential in others and create pathways for growth and development, building leadership capacity in those they lead.'
    },
    {
      title: 'Strategic Decision-Making',
      description: 'They can make difficult decisions based on long-term vision rather than short-term pressure, maintaining focus on ultimate objectives even under stress.'
    }
  ],
  challenges: [
    {
      title: 'Impatience with Process',
      description: 'Their focus on long-term vision can sometimes lead to impatience with necessary processes or people who don\'t share their sense of urgency.'
    },
    {
      title: 'Tendency to Control',
      description: 'Their natural leadership abilities can sometimes become controlling, micromanaging others rather than empowering them to lead in their own areas.'
    },
    {
      title: 'Neglect of Present Needs',
      description: 'Their focus on future vision can sometimes cause them to overlook immediate needs or concerns that require attention in the present moment.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Systematic Planning vs. Impulsive Revolution' },
    { gift: 'Servant', conflict: 'Long-term Planning vs. Immediate Action' },
    { gift: 'Erudite', conflict: 'Strategic Timing vs. Thorough Research' },
    { gift: 'Enthusiast', conflict: 'Long-term Planning vs. Immediate Connection' },
    { gift: 'Host', conflict: 'Systematic Planning vs. Generous Investment' },
    { gift: 'Lover', conflict: 'Strategic Direction vs. Individual Care' }
  ],
  leadershipStyle: {
    title: 'Visionary Architect',
    description: 'Leadership-oriented leaders lead through vision-casting and systematic development of people and organizations.',
    characteristics: ['Vision Casting', 'Strategic Planning', 'Organization Building', 'People Development', 'Long-term Thinking']
  },
  interactions: [
    'Give them opportunities to cast vision and plan for the future.',
    'Include them in strategic decisions and long-term planning processes.',
    'Allow them to develop systems and processes that improve organizational effectiveness.',
    'Help them balance long-term vision with attention to immediate needs and people.'
  ],
  combinations: [
    {
      title: 'Strategist-Catalyst (The Revolutionary Architect)',
      description: 'This combination produces leaders who can both envision transformation and build the systems to sustain it. They don\'t just disrupt; they architect better alternatives and create lasting change through strategic planning and systematic implementation.'
    },
    {
      title: 'Strategist-Servant (The Builder-Leader)',
      description: 'This blend creates leaders who build through hands-on involvement and example. They don\'t just plan from a distance; they work alongside their team, demonstrating the vision through their own diligent effort and practical engagement.'
    },
    {
      title: 'Strategist-Erudite (The Research-Based Visionary)',
      description: 'This combination produces leaders who base their strategic planning on solid research and deep understanding. They don\'t just have intuitive vision; they can support their direction with well-researched facts and comprehensive analysis.'
    },
    {
      title: 'Strategist-Enthusiast (The Inspiring Visionary)',
      description: 'This blend creates leaders who can both see the future and inspire others to work toward it. They combine strategic planning with relational skills, making long-term goals feel exciting and achievable for their teams.'
    },
    {
      title: 'Strategist-Host (The Resource-Backed Visionary)',
      description: 'This combination produces leaders who can both envision the future and fund its realization. They understand how to deploy resources strategically to build sustainable systems and create lasting organizational capacity.'
    },
    {
      title: 'Strategist-Lover (The Compassionate Leader)',
      description: 'This blend creates leaders who build systems with deep care for individual needs and emotional well-being. They ensure that their strategic planning includes attention to how changes will affect people and prioritize creating emotionally safe environments.'
    }
  ],
  commission: 'Nehemiah 2:12: "I had not told anyone what my God had put in my heart to do for Jerusalem."'
}

export default function StrategistPage() {
  return <GiftLayout gift={giftData} />
}
