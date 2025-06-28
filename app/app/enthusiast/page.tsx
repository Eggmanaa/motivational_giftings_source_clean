
'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Magnet, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Enthusiast',
  subtitle: 'The Gift of Encouragement',
  nextGift: { name: 'The Host', path: '/host' },
  prevGift: { name: 'The Erudite', path: '/erudite' },
  logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
  colors: {
    primary: 'bg-[#c88b6c]',
    secondary: 'bg-[#fbe6cf]',
    accent: 'bg-[#7c3c24]',
    light: 'bg-rose-50',
    text: 'text-[#7c3c24]',
    gradient: 'from-[#c88b6c] to-[#7c3c24]'
  },
  metaphor: {
    title: 'The Magnet',
    description: 'The magnet represents the natural ability to attract and align people toward positive outcomes. Like a powerful magnet that draws metal objects into proper alignment, those with the gift of encouragement have an irresistible pull that brings out the best in others and unites people around shared purpose.',
    icon: Magnet
  },
  profileSummary: 'The Enthusiast operates under a divine mandate to champion the potential in others and foster meaningful connections. They are relational architects who see the best in people and have an extraordinary ability to inspire others to reach their full potential through genuine affirmation and energetic support.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to encourage, then give encouragement."',
    '1 Thessalonians 5:11 - "Therefore encourage one another and build each other up."'
  ],
  descriptiveWords: ['Enthusiastic', 'Rallying', 'Expressive', 'Affirming', 'Motivational', 'Interpersonal'],
  coreFramework: {
    question: 'Are we building a bond?',
    questionDescription: 'The Enthusiast instinctively evaluates whether interactions are creating connection and bringing out the best in people. They are always looking for ways to strengthen relationships and build bridges between individuals.',
    energizer: 'Positive Connection',
    energizerDescription: 'Enthusiasts are energized by meaningful relationships and the opportunity to help others succeed. They thrive in environments where people support each other and celebrate victories together.',
    drive: 'Relational Unity',
    driveDescription: 'They are compelled to create harmony and inspire others to reach their potential, working tirelessly to build bridges, resolve conflicts, and foster an atmosphere where everyone can flourish.'
  },
  strengths: [
    {
      title: 'Natural Relationship Builder',
      description: 'They have an intuitive ability to connect with people from all backgrounds and help them feel valued, seen, and appreciated for who they are.'
    },
    {
      title: 'Inspirational Vision',
      description: 'They can see potential in others that people don\'t see in themselves and have the gift to help others believe in and pursue that potential.'
    },
    {
      title: 'Positive Energy',
      description: 'They bring life, hope, and enthusiasm to every situation, naturally lifting the spirits of those around them and creating an atmosphere of possibility.'
    },
    {
      title: 'Bridge-Building Skills',
      description: 'They excel at bringing different people together, mediating conflicts, and helping diverse groups find common ground and shared purpose.'
    }
  ],
  challenges: [
    {
      title: 'Avoiding Difficult Conversations',
      description: 'Their desire for harmony can lead them to avoid necessary confrontations or difficult truths that need to be addressed for genuine growth.'
    },
    {
      title: 'Over-Optimism',
      description: 'Their positive outlook can sometimes lead them to minimize real problems or risks, potentially enabling unhealthy situations to continue.'
    },
    {
      title: 'People-Pleasing Tendencies',
      description: 'Their strong need for relational harmony can lead to compromising their own values or overcommitting themselves to keep others happy.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Positive Harmony vs. Necessary Disruption' },
    { gift: 'Servant', conflict: 'Relationship Focus vs. Task Completion' },
    { gift: 'Erudite', conflict: 'Relational Harmony vs. Objective Truth' },
    { gift: 'Lover', conflict: 'Group Harmony vs. Individual Protection' },
    { gift: 'Strategist', conflict: 'Immediate Connection vs. Long-term Planning' },
    { gift: 'Host', conflict: 'Relational Investment vs. Resource Stewardship' }
  ],
  leadershipStyle: {
    title: 'Inspirational Motivator',
    description: 'Encouragement-oriented leaders lead by inspiring others and creating environments where people want to give their best effort.',
    characteristics: ['Team Building', 'Motivational Communication', 'Conflict Resolution', 'Talent Development', 'Positive Culture Creation']
  },
  interactions: [
    'Include them in decisions that affect team dynamics and relationships.',
    'Give them opportunities to celebrate others and build team morale.',
    'Be patient with their need to process decisions relationally.',
    'Help them develop skills for having difficult but necessary conversations.'
  ],
  combinations: [
    {
      title: 'Enthusiast-Catalyst (The Inspiring Revolutionary)',
      description: 'This combination creates leaders who can challenge systems while maintaining relational connection. They bring people along with change rather than forcing it, inspiring others to embrace transformation through relationship and shared vision.'
    },
    {
      title: 'Enthusiast-Servant (The Encouraging Helper)',
      description: 'This blend produces people who serve others with exceptional relational warmth. They don\'t just meet practical needs; they do so in ways that build people up and make them feel valued, combining tangible help with emotional encouragement.'
    },
    {
      title: 'Enthusiast-Erudite (The Relational Teacher)',
      description: 'This combination creates educators who make learning relational and inspiring. They combine deep knowledge with the ability to connect with people, making education both intellectually rigorous and emotionally engaging.'
    },
    {
      title: 'Enthusiast-Lover (The Healing Connector)',
      description: 'This blend creates individuals who bring both encouragement and deep emotional healing. They don\'t just inspire people; they create safe spaces where wounded hearts can heal while being affirmed and supported toward wholeness.'
    },
    {
      title: 'Enthusiast-Strategist (The Vision-Casting Leader)',
      description: 'This combination produces leaders who can both see the future and inspire others to work toward it. They combine strategic planning with the ability to rally teams around a compelling vision, making long-term goals feel exciting and achievable.'
    },
    {
      title: 'Enthusiast-Host (The Generous Encourager)',
      description: 'This blend combines relational building with strategic generosity. They don\'t just encourage with words; they invest resources wisely to empower others, creating environments where people feel both inspired and practically supported to succeed.'
    }
  ],
  commission: 'Acts 4:36: "Joseph, a Levite from Cyprus, whom the apostles called Barnabas (which means Son of Encouragement)."'
}

export default function EnthusiastPage() {
  return <GiftLayout gift={giftData} />
}
