

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Compass, Eye, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Strategist',
  subtitle: 'The Gift of Leadership',
  nextGift: { name: 'The Lover', path: '/lover' },
  prevGift: { name: 'The Host', path: '/host' },
  logoPath: '/The Strategist The Gift of Leadership Logo.png',
  colors: {
    primary: 'bg-gray-500',
    secondary: 'bg-gray-600',
    accent: 'bg-gray-700',
    light: 'bg-gray-50',
    text: 'text-gray-900',
    gradient: 'from-gray-500 to-gray-700'
  },
  metaphor: {
    title: 'The Ship\'s Helm',
    description: 'The ship\'s helm represents the steady, purposeful guidance that keeps an organization moving toward its destination despite changing winds and currents. Like a skilled helmsman who reads both the immediate conditions and the distant horizon, those with the gift of leadership navigate toward long-term vision while managing present realities.',
    icon: Compass
  },
  profileSummary: 'The Strategist carries a divine capacity to see future possibilities and architect the systems required to make them reality. They are natural visionaries and systematic builders, driven by the ability to envision what could be and the determination to create the pathways to achieve it.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to lead, do it diligently."',
    'Proverbs 27:14 - "Where there is no vision, the people perish."'
  ],
  descriptiveWords: ['Decisive', 'Goal-oriented', 'Authoritative', 'Systematic', 'Developmental', 'Architectural'],
  coreFramework: {
    question: 'Where are we going, and what is the best way to get there?',
    questionDescription: 'The Strategist instinctively thinks in terms of vision and systems. They naturally evaluate situations based on their alignment with long-term objectives and the systematic steps required to achieve them.',
    energizer: 'Vision Clarity',
    energizerDescription: 'Strategists are energized by clear, compelling visions of the future and the opportunity to build systems that make those visions reality. They thrive when working toward meaningful, long-term goals.',
    drive: 'Strategic Direction',
    driveDescription: 'They are compelled to create clear direction and systematic pathways toward meaningful goals. Their greatest satisfaction comes from seeing well-designed systems successfully achieve their intended outcomes.'
  },
  strengths: [
    {
      title: 'Visionary Thinking',
      description: 'They possess an exceptional ability to envision future possibilities and see the big picture in ways that others cannot.'
    },
    {
      title: 'Systems Architecture',
      description: 'They excel at designing and implementing systematic approaches that turn visions into achievable, step-by-step realities.'
    },
    {
      title: 'Strategic Decision-Making',
      description: 'They have a natural ability to make decisions that align with long-term objectives rather than just addressing immediate concerns.'
    },
    {
      title: 'Development of Others',
      description: 'They are gifted at recognizing potential in others and creating opportunities for people to grow and contribute to larger objectives.'
    }
  ],
  challenges: [
    {
      title: 'Impatience with Details',
      description: 'Their focus on big-picture vision can sometimes lead them to overlook important details or become impatient with necessary but mundane tasks.'
    },
    {
      title: 'Tendency to Overwhelm Others',
      description: 'Their ambitious visions and systematic approaches can sometimes feel overwhelming or unrealistic to others who don\'t share their strategic perspective.'
    },
    {
      title: 'Difficulty with Immediate Needs',
      description: 'Their long-term focus can make it challenging for them to respond effectively to immediate, urgent needs that don\'t fit into their strategic plans.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Impulsive Revolution vs. The Master Plan' },
    { gift: 'Servant', conflict: 'Present Tasks vs. Future Vision' },
    { gift: 'Erudite', conflict: 'Present Understanding vs. Future Vision' },
    { gift: 'Enthusiast', conflict: 'Present Relationships vs. Future Goals' },
    { gift: 'Lover', conflict: 'Strategic Efficiency vs. Individual Care' },
    { gift: 'Host', conflict: 'Resource Investment vs. Vision Investment' }
  ],
  leadershipStyle: {
    title: 'Visionary Architect',
    description: 'Leadership-oriented leaders guide through strategic vision and systematic development.',
    characteristics: ['Vision Casting', 'Strategic Planning', 'Systems Development', 'People Development', 'Long-term Focus']
  },
  interactions: [
    'Respect their need to understand how immediate tasks fit into the bigger picture.',
    'Support their long-term thinking and don\'t pressure them for quick fixes to complex problems.',
    'Help them communicate their vision in ways that others can understand and embrace.',
    'Appreciate their commitment to systematic development and sustainable growth.'
  ],
  archetypes: [
    {
      name: 'The Apex Visionary',
      description: 'Combining the Strategist\'s systematic planning with the Catalyst\'s transformational vision and the Erudite\'s intellectual depth, this archetype represents the ultimate visionary leader. They create comprehensive, research-based strategies for revolutionary transformation.'
    },
    {
      name: 'The Visionary Implementer',
      description: 'This archetype blends strategic planning with prophetic insight and practical service, creating leaders who can both envision transformation and systematically implement it through diligent, organized action.'
    },
    {
      name: 'The Resourced Revolutionary',
      description: 'Merging strategic leadership with transformational vision and wise resource management, this archetype leads revolutionary change through carefully planned resource deployment and systematic transformation.'
    },
    {
      name: 'The Galvanizing Leader',
      description: 'This archetype combines strategic direction with prophetic vision and inspirational motivation, creating leaders who can both plan systematically and rally teams toward transformational goals with passion.'
    },
    {
      name: 'The Protective Visionary',
      description: 'Blending strategic thinking with transformational insight and merciful compassion, this archetype leads change while carefully protecting and caring for the people affected by systematic transformation.'
    },
    {
      name: 'The Master Craftsman',
      description: 'This archetype combines strategic planning with deep learning and practical service, creating skilled leaders who develop systematic approaches based on both intellectual understanding and practical implementation.'
    },
    {
      name: 'The Prudent Architect',
      description: 'Merging strategic vision with scholarly depth and wise resource management, this archetype designs and builds comprehensive systems based on thorough research and careful stewardship.'
    },
    {
      name: 'The Engaging Mentor',
      description: 'This archetype blends strategic thinking with intellectual depth and inspirational communication, creating mentors who guide others through both systematic planning and motivational leadership.'
    },
    {
      name: 'The Wise Shepherd',
      description: 'Combining strategic leadership with scholarly understanding and merciful compassion, this archetype guides others with both systematic planning and caring, protective oversight.'
    },
    {
      name: 'The Master Provider',
      description: 'This archetype merges strategic vision with practical service and wise resource management, creating providers who systematically serve others through careful planning and generous stewardship.'
    },
    {
      name: 'The Encouraging Shepherd',
      description: 'Blending strategic leadership with inspirational encouragement and merciful love, this archetype guides others through both systematic planning and compassionate, motivational care.'
    },
    {
      name: 'The Inspirational Implementer',
      description: 'This archetype combines strategic planning with practical service and enthusiastic encouragement, implementing systematic change through both organized action and inspiring motivation.'
    },
    {
      name: 'The Protective Architect',
      description: 'Merging strategic vision with practical service and merciful compassion, this archetype builds systematic solutions that protect and serve others with both careful planning and loving care.'
    },
    {
      name: 'The Kingdom Cultivator',
      description: 'This archetype blends strategic leadership with generous resource sharing and inspirational encouragement, cultivating systematic growth through both careful planning and joyful investment.'
    },
    {
      name: 'The Benevolent Leader',
      description: 'Combining strategic vision with wise resource management and merciful love, this archetype leads systematically while ensuring that plans and resources serve others with generous compassion.'
    }
  ],
  commission: 'Nehemiah 2:17-18: "Then I said to them, \'You see the trouble we are in: Jerusalem lies in ruins, and its gates have been burned with fire. Come, let us rebuild the wall of Jerusalem, and we will no longer be in disgrace.\' I also told them about the gracious hand of my God on me and what the king had said to me. They replied, \'Let us start rebuilding.\' So they began this good work."'
}

export default function StrategistPage() {
  return <GiftLayout gift={giftData} />
}

