

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Building, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Host',
  subtitle: 'The Gift of Giving',
  nextGift: { name: 'The Strategist', path: '/strategist' },
  prevGift: { name: 'The Enthusiast', path: '/enthusiast' },
  logoPath: '/The Host The Gift of Giving Logo.png',
  colors: {
    primary: 'bg-green-600',
    secondary: 'bg-green-700',
    accent: 'bg-green-800',
    light: 'bg-green-50',
    text: 'text-green-900',
    gradient: 'from-green-600 to-green-800'
  },
  metaphor: {
    title: 'The Silo',
    description: 'The silo represents the strategic storage and distribution of resources for maximum impact. Like a grain silo that preserves harvest abundance for future seasons, those with the gift of giving understand how to steward resources wisely and release them strategically for the greatest benefit.',
    icon: Building
  },
  profileSummary: 'The Host understands that all resources are entrusted to them for the benefit of others through strategic stewardship. They are driven not by accumulation but by multiplication—finding ways to use what they have been given to empower others and create sustainable impact.',
  foundationalVerses: [
    'Romans 12:8 - "If it is giving, then give generously."',
    '2 Corinthians 9:7 - "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."'
  ],
  descriptiveWords: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant'],
  coreFramework: {
    question: 'How are we stewarding our resources?',
    questionDescription: 'The Host instinctively evaluates situations based on resource stewardship and the potential for strategic impact. They naturally think in terms of wise investment and generous multiplication.',
    energizer: 'Strategic Generosity',
    energizerDescription: 'Hosts are energized by opportunities to deploy resources in ways that empower others and create lasting impact. They thrive when they can see their giving multiply and benefit many.',
    drive: 'Resource Multiplication',
    driveDescription: 'They are compelled to steward resources wisely and give strategically to create maximum positive impact. Their greatest joy comes from seeing their generosity empower others to succeed and give in return.'
  },
  strengths: [
    {
      title: 'Strategic Generosity',
      description: 'They possess an exceptional ability to give in ways that create maximum impact and empower others to succeed and give in return.'
    },
    {
      title: 'Resource Wisdom',
      description: 'They have a natural understanding of how to manage, preserve, and multiply resources for long-term benefit rather than short-term gratification.'
    },
    {
      title: 'Empowerment Focus',
      description: 'They excel at using their resources to empower others, creating opportunities for people to develop their own capabilities and become successful.'
    },
    {
      title: 'Multiplication Mindset',
      description: 'They think in terms of creating systems and opportunities that multiply impact rather than simply meeting immediate needs.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Control Outcomes',
      description: 'Their strategic approach to giving can sometimes lead them to try to control how their gifts are used rather than trusting the recipients.'
    },
    {
      title: 'Difficulty with Spontaneous Giving',
      description: 'Their preference for strategic planning can make it challenging for them to respond to immediate, unplanned needs with flexibility.'
    },
    {
      title: 'Judgment of Poor Stewardship',
      description: 'They may become frustrated with others who don\'t share their commitment to wise resource management and strategic thinking.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Bold Risk vs. Wise Stewardship' },
    { gift: 'Servant', conflict: 'Direct Service vs. Resource Management' },
    { gift: 'Erudite', conflict: 'Knowledge vs. Practical Application' },
    { gift: 'Enthusiast', conflict: 'Emotional Connection vs. Resource Management' },
    { gift: 'Lover', conflict: 'Strategic Giving vs. Compassionate Response' },
    { gift: 'Strategist', conflict: 'Resource Investment vs. Vision Investment' }
  ],
  leadershipStyle: {
    title: 'Empowering Steward',
    description: 'Giving-oriented leaders inspire through strategic generosity and resource multiplication.',
    characteristics: ['Strategic Giving', 'Resource Development', 'Empowerment Leadership', 'Multiplication Focus', 'Stewardship Excellence']
  },
  interactions: [
    'Respect their desire to understand how resources will be used before committing.',
    'Show them the long-term impact and multiplication potential of projects.',
    'Don\'t pressure them for immediate decisions; they need time to consider strategic implications.',
    'Appreciate their commitment to wise stewardship and empowerment of others.'
  ],
  archetypes: [
    {
      name: 'The Scholarly Investor',
      description: 'This archetype combines wise resource management with transformational vision and intellectual depth, making strategic investments based on both prophetic insight and thorough research for maximum transformational impact.'
    },
    {
      name: 'The Resourced Revolutionary',
      description: 'Blending generous resource deployment with prophetic vision and strategic planning, this archetype funds revolutionary change through both transformational insight and systematic resource stewardship.'
    },
    {
      name: 'The Prudent Architect',
      description: 'This archetype merges wise resource management with scholarly depth and strategic vision, designing and funding comprehensive systems based on both intellectual understanding and careful stewardship.'
    },
    {
      name: 'The Practical Revolutionary',
      description: 'Combining generous resource sharing with practical service and transformational vision, this archetype supports revolutionary change through both faithful work and wise stewardship of resources.'
    },
    {
      name: 'The Faithful Steward',
      description: 'This archetype blends wise resource management with practical service and intellectual depth, serving others through both faithful work and scholarly understanding of stewardship principles.'
    },
    {
      name: 'The Joyful Benefactor',
      description: 'Merging generous resource sharing with practical service and inspirational encouragement, this archetype serves others through both faithful provision and joyful, encouraging support.'
    },
    {
      name: 'The Master Provider',
      description: 'This archetype combines wise resource management with practical service and strategic planning, systematically providing for others through both careful stewardship and organized service.'
    },
    {
      name: 'The Tender Provider',
      description: 'Blending generous resource sharing with practical service and merciful compassion, this archetype provides for others through both faithful work and loving, compassionate care.'
    },
    {
      name: 'The Lavish Celebrant',
      description: 'This archetype merges generous resource deployment with inspirational encouragement and merciful love, creating joyful celebrations and experiences that both encourage and provide loving support.'
    },
    {
      name: 'The Generous Pioneer',
      description: 'Combining wise resource management with transformational vision and inspirational encouragement, this archetype pioneers new paths through both prophetic insight and generous, encouraging investment.'
    },
    {
      name: 'The Resourced Healer',
      description: 'This archetype blends generous resource deployment with transformational vision and merciful compassion, bringing healing change through both prophetic insight and loving, generous provision.'
    },
    {
      name: 'The Prudent Mentor',
      description: 'Merging wise resource management with intellectual depth and inspirational encouragement, this archetype mentors others through both scholarly wisdom and generous, encouraging investment in their development.'
    },
    {
      name: 'The Benevolent Counselor',
      description: 'This archetype combines generous resource sharing with scholarly understanding and merciful love, counseling others through both intellectual wisdom and loving, generous support.'
    },
    {
      name: 'The Kingdom Cultivator',
      description: 'Blending wise resource management with strategic planning and inspirational encouragement, this archetype cultivates growth through both systematic stewardship and joyful, encouraging investment.'
    },
    {
      name: 'The Benevolent Leader',
      description: 'This archetype merges generous resource deployment with strategic vision and merciful compassion, leading others through both systematic planning and loving, generous provision for their needs.'
    }
  ],
  commission: 'Acts 4:34-35: "There were no needy persons among them. For from time to time those who owned land or houses sold them, brought the money from the sales and put it at the apostles\' feet, and it was distributed to anyone who had need."'
}

export default function HostPage() {
  return <GiftLayout gift={giftData} />
}

