

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Wrench, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Servant of All',
  subtitle: 'The Gift of Service',
  nextGift: { name: 'The Erudite', path: '/erudite' },
  prevGift: { name: 'The Catalyst', path: '/catalyst' },
  logoPath: '/The Servant of All The Gift of Service Logo.png',
  colors: {
    primary: 'bg-yellow-500',
    secondary: 'bg-yellow-600',
    accent: 'bg-yellow-700',
    light: 'bg-yellow-50',
    text: 'text-yellow-900',
    gradient: 'from-yellow-500 to-yellow-700'
  },
  metaphor: {
    title: 'The Harvester',
    description: 'The harvester represents the tireless, systematic work of gathering what has been planted. Like a combine harvester moving through fields with precision and endurance, those with the gift of service work with methodical excellence to meet practical needs and ensure nothing valuable is wasted.',
    icon: Wrench
  },
  profileSummary: 'The Servant of All possesses a divine compulsion to meet practical needs through tangible action and faithful work. They are the backbone of any organization, driven not by recognition but by the deep satisfaction of seeing tasks completed with excellence and people genuinely helped.',
  foundationalVerses: [
    'Romans 12:7 - "If it is serving, then serve; if it is teaching, then teach."',
    'Galatians 5:13 - "Serve one another humbly in love."'
  ],
  descriptiveWords: ['Industrious', 'Hands-on', 'Consistent', 'Meticulous', 'Supportive', 'Conscientious'],
  coreFramework: {
    question: 'What needs to be done, and who is doing it?',
    questionDescription: 'The Servant of All instinctively scans for unmet practical needs and takes responsibility for ensuring they are addressed. They naturally think in terms of tasks, processes, and the step-by-step work required to serve others effectively.',
    energizer: 'Diligent Work Ethic',
    energizerDescription: 'Servants are energized by being around others who share their commitment to hard work and excellence. They thrive in environments where quality work is valued and appreciated.',
    drive: 'Practical Service',
    driveDescription: 'They are compelled to meet tangible, practical needs through faithful work and reliable action. Their greatest joy comes from knowing their labor has genuinely helped someone in a meaningful way.'
  },
  strengths: [
    {
      title: 'Unwavering Dependability',
      description: 'They possess a rare level of reliability that others can count on. When they commit to something, it gets done with excellence and on time.'
    },
    {
      title: 'Excellence in Execution',
      description: 'They have a natural drive for quality and attention to detail that ensures work is not just completed but completed well.'
    },
    {
      title: 'Practical Problem-Solving',
      description: 'They excel at finding practical, effective solutions to real-world problems and implementing them efficiently.'
    },
    {
      title: 'Faithful Endurance',
      description: 'They possess the perseverance to stick with tasks through completion, even when the work is difficult or unrecognized.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Over-Commit',
      description: 'Their desire to help can lead them to take on more than they can handle, resulting in burnout and resentment.'
    },
    {
      title: 'Difficulty Saying No',
      description: 'They may struggle to set healthy boundaries and prioritize their own needs when others are asking for help.'
    },
    {
      title: 'Criticism of Others\' Work Standards',
      description: 'Their high standards for quality work can lead to frustration and criticism when others don\'t meet their expectations.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Process vs. Disruption' },
    { gift: 'Enthusiast', conflict: 'Task Focus vs. Relationship Focus' },
    { gift: 'Lover', conflict: 'Practical Help vs. Emotional Support' },
    { gift: 'Strategist', conflict: 'Present Tasks vs. Future Vision' },
    { gift: 'Erudite', conflict: 'Action vs. Analysis' },
    { gift: 'Host', conflict: 'Direct Service vs. Resource Management' }
  ],
  leadershipStyle: {
    title: 'Lead by Example',
    description: 'Service-oriented leaders inspire through their work ethic and commitment to excellence.',
    characteristics: ['Model Excellence', 'Practical Leadership', 'Servant Leadership', 'Task Management', 'Reliability']
  },
  interactions: [
    'Appreciate their behind-the-scenes work and acknowledge their contributions.',
    'Give them clear expectations and the resources they need to do excellent work.',
    'Don\'t take advantage of their willingness to help; respect their time and energy.',
    'Include them in planning so they understand how their work fits into the bigger picture.'
  ],
  archetypes: [
    {
      name: 'The Principled Reformer',
      description: 'This archetype blends practical service with prophetic insight and scholarly depth, creating reformers who implement change through both diligent work and intellectual rigor, serving the cause of transformation with excellence.'
    },
    {
      name: 'The Visionary Implementer',
      description: 'Combining practical service with transformational vision and strategic planning, this archetype turns prophetic insights into systematic reality through dedicated, organized implementation and faithful execution.'
    },
    {
      name: 'The Master Craftsman',
      description: 'This archetype merges practical service with intellectual depth and strategic thinking, creating skilled practitioners who serve through both understanding and systematic, excellent implementation of their craft.'
    },
    {
      name: 'The Practical Revolutionary',
      description: 'Blending practical service with transformational vision and generous resource sharing, this archetype serves revolutionary change through both faithful work and wise stewardship of resources for transformation.'
    },
    {
      name: 'The Faithful Steward',
      description: 'This archetype combines practical service with intellectual depth and generous resource management, serving others through both understanding and wise stewardship of time, talents, and resources.'
    },
    {
      name: 'The Joyful Benefactor',
      description: 'Merging practical service with generous resource sharing and inspirational encouragement, this archetype serves others through both faithful work and joyful, generous provision of resources and support.'
    },
    {
      name: 'The Master Provider',
      description: 'This archetype blends practical service with strategic planning and wise resource management, systematically providing for others through both diligent work and careful stewardship of resources.'
    },
    {
      name: 'The Tender Provider',
      description: 'Combining practical service with generous resource sharing and merciful compassion, this archetype provides for others through both faithful work and loving, generous care for their needs.'
    },
    {
      name: 'The Devoted Caretaker',
      description: 'This archetype merges practical service with inspirational encouragement and merciful love, caring for others through both dedicated work and compassionate, encouraging support.'
    },
    {
      name: 'The Practical Pioneer',
      description: 'Blending practical service with transformational vision and inspirational encouragement, this archetype pioneers new paths through both faithful work and enthusiastic, encouraging action.'
    },
    {
      name: 'The Compassionate Builder',
      description: 'This archetype combines practical service with transformational vision and merciful compassion, building new realities through both diligent work and loving care for those affected by change.'
    },
    {
      name: 'The Meticulous Motivator',
      description: 'Merging practical service with intellectual depth and inspirational encouragement, this archetype motivates others through both excellent, detailed work and encouraging, knowledgeable guidance.'
    },
    {
      name: 'The Wise Caretaker',
      description: 'This archetype blends practical service with scholarly understanding and merciful compassion, caring for others through both faithful work and wise, loving support based on deep understanding.'
    },
    {
      name: 'The Inspirational Implementer',
      description: 'Combining practical service with strategic planning and enthusiastic encouragement, this archetype implements systematic change through both organized work and inspiring, motivational action.'
    },
    {
      name: 'The Protective Architect',
      description: 'This archetype merges practical service with strategic vision and merciful compassion, building protective systems through both faithful work and careful, loving consideration for those being served.'
    }
  ],
  commission: 'Matthew 23:11: "The greatest among you will be your servant."'
}

export default function ServantPage() {
  return <GiftLayout gift={giftData} />
}

