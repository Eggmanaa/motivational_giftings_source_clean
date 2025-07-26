

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Flame, BookOpen, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Catalyst',
  subtitle: 'The Gift of Prophecy',
  nextGift: { name: 'The Servant of All', path: '/servant' },
  prevGift: { name: 'The Lover', path: '/lover' },
  logoPath: '/The Catalyst The Gift of Prophecy Logo.png',
  colors: {
    primary: 'bg-red-600',
    secondary: 'bg-red-700',
    accent: 'bg-red-800',
    light: 'bg-red-50',
    text: 'text-red-900',
    gradient: 'from-red-600 to-red-800'
  },
  metaphor: {
    title: 'The Volcano',
    description: 'The volcano represents the powerful, transformative force within the prophetically gifted—a divine fire that builds pressure beneath the surface until it erupts in truth-telling and catalytic change. The color Lava Red represents this molten intensity, symbolizing the heated passion for truth and the creative and destructive potential of the gift.',
    icon: Flame
  },
  profileSummary: 'The Catalyst is a visionary and pioneering force, driven by a need for truth and a passion for revolutionary transformation. This is not merely a personality trait but a sacred calling—a divine operational style that compels them to challenge the status quo, uproot broken systems, and build new, more effective ones in their place.',
  foundationalVerses: [
    'Romans 12:6 - "Having gifts that differ according to the grace given to us, let us use them: if prophecy, in proportion to our faith."',
    '1 Thessalonians 5:21 - "Test all things; hold fast what is good."'
  ],
  descriptiveWords: ['Innovative', 'Challenger', 'Assured', 'Discerning', 'Go-getting', 'Adventurous'],
  coreFramework: {
    question: 'What is the truth that will unlock transformation here?',
    questionDescription: 'The Catalyst instinctively searches for the foundational truth that, once revealed, will catalyze change. Where others see a simple conflict, the Catalyst sees a broken system and discerns the pathway to its renewal.',
    energizer: 'Willingness to Confront Reality',
    energizerDescription: 'Catalysts are energized by courage, not just comfort. They need to be surrounded by people willing to look at the brutal facts of a situation and act on them.',
    drive: 'Transformation',
    driveDescription: 'They are compelled to spark transformation and create breakthrough solutions, acting from a sense of eternal perspective while pioneering innovative approaches that revolutionize systems.'
  },
  strengths: [
    {
      title: 'Visionary Courage',
      description: 'They possess a profound courage that enables them to speak truth to power and challenge entrenched systems that others avoid.'
    },
    {
      title: 'Unwavering Integrity', 
      description: 'They are driven by an uncompromising commitment to integrity and an innate desire for alignment between words, actions, and motives.'
    },
    {
      title: 'Passionate Conviction',
      description: 'They operate from a place of deep, immovable conviction, giving them the resilience to stand for what is right, even in the face of opposition.'
    },
    {
      title: 'Drive for Authentic Renewal',
      description: 'Beyond simply pointing out flaws, their ultimate strength is a powerful vision for genuine renewal and the relentless drive to help build it.'
    }
  ],
  challenges: [
    {
      title: 'A Tendency Toward Harsh Judgment',
      description: 'Their high standards can cause them to judge others\' perceived failures without sufficient grace.'
    },
    {
      title: 'Impatience with Process',
      description: 'Their breakneck desire for results can cause them to view other personalities as barriers to change.'
    },
    {
      title: 'Emotional Burden and Isolation',
      description: 'The constant awareness of what\'s wrong can create a heavy emotional burden, leading to cynicism and isolation if not balanced with grace.'
    }
  ],
  contentions: [
    { gift: 'Servant of All', conflict: 'Process vs. Disruption' },
    { gift: 'Enthusiast', conflict: 'Raw Truth vs. Positive Harmony' },
    { gift: 'Lover', conflict: 'Brutal Honesty vs. Emotional Safety' },
    { gift: 'Strategist', conflict: 'Impulsive Revolution vs. The Master Plan' },
    { gift: 'Erudite', conflict: 'Swift Intuition vs. Thorough Analysis' },
    { gift: 'Host', conflict: 'Bold Risk vs. Wise Stewardship' }
  ],
  leadershipStyle: {
    title: 'Catalytic Innovator',
    description: 'Prophetic leaders lead through transformational vision and breakthrough thinking.',
    characteristics: ['Disruptive Innovation', 'Catalytic Communication', 'Pioneering Spirit', 'Systems Transformation', 'Moral Courage']
  },
  interactions: [
    'Be direct and willing to confront hard truths; they value courage over comfort.',
    'Focus on the "why" behind a project, not just the "what."',
    'Give them problems to solve and a safe place to fail without judgment.',
    'Don\'t be offended by their directness; understand it often comes from a desire to improve things.'
  ],
  archetypes: [
    {
      name: 'The Apex Visionary',
      description: 'Combining the Catalyst\'s transformational vision with the Erudite\'s intellectual depth and the Strategist\'s systematic approach, this archetype represents the pinnacle of visionary leadership. They see what needs to change, understand it deeply, and architect comprehensive plans to achieve revolutionary transformation.'
    },
    {
      name: 'The Principled Reformer',
      description: 'This archetype blends the Catalyst\'s passion for truth with the Erudite\'s scholarly approach and the Servant\'s commitment to practical action. They reform systems not just with prophetic insight, but with rigorous research and diligent implementation.'
    },
    {
      name: 'The Scholarly Investor',
      description: 'Combining prophetic vision with intellectual rigor and strategic resource management, this archetype transforms systems through well-researched investments and thoughtful stewardship of resources for revolutionary change.'
    },
    {
      name: 'The Insightful Inspirer',
      description: 'This archetype merges the Catalyst\'s transformational vision with deep learning and inspirational communication, creating leaders who can both discern truth and motivate others to embrace necessary change with enthusiasm.'
    },
    {
      name: 'The Compassionate Sage',
      description: 'Blending prophetic insight with intellectual wisdom and merciful understanding, this archetype brings transformation through truth delivered with deep compassion and scholarly depth.'
    },
    {
      name: 'The Visionary Implementer',
      description: 'This archetype combines revolutionary vision with strategic planning and practical execution, ensuring that transformational ideas become systematic realities through careful implementation.'
    },
    {
      name: 'The Resourced Revolutionary',
      description: 'Merging prophetic transformation with strategic leadership and generous resource deployment, this archetype funds and leads revolutionary change through wise stewardship and long-term planning.'
    },
    {
      name: 'The Galvanizing Leader',
      description: 'This archetype combines transformational vision with strategic direction and inspirational motivation, creating leaders who can rally teams toward revolutionary goals with both passion and planning.'
    },
    {
      name: 'The Protective Visionary',
      description: 'Blending prophetic insight with strategic thinking and merciful compassion, this archetype leads transformation while carefully protecting and caring for the people affected by change.'
    },
    {
      name: 'The Practical Revolutionary',
      description: 'This archetype combines prophetic vision with practical service and generous resource sharing, ensuring that revolutionary ideas are grounded in tangible action and supported by wise stewardship.'
    },
    {
      name: 'The Compassionate Agitator',
      description: 'Merging transformational truth-telling with inspirational encouragement and merciful love, this archetype brings change through passionate advocacy tempered by deep compassion for people.'
    },
    {
      name: 'The Practical Pioneer',
      description: 'This archetype blends prophetic vision with diligent service and enthusiastic motivation, pioneering new paths through both revolutionary insight and practical, encouraging action.'
    },
    {
      name: 'The Compassionate Builder',
      description: 'Combining transformational vision with practical service and merciful love, this archetype builds new systems with both prophetic insight and deep care for human dignity and emotional well-being.'
    },
    {
      name: 'The Generous Pioneer',
      description: 'This archetype merges revolutionary vision with generous resource sharing and enthusiastic encouragement, pioneering change through both prophetic insight and joyful, generous support.'
    },
    {
      name: 'The Resourced Healer',
      description: 'Blending transformational vision with generous stewardship and merciful compassion, this archetype brings healing change through wise resource deployment and deep empathy for those in need.'
    }
  ],
  commission: 'Jeremiah 1:10: "See, today I appoint you over nations and kingdoms to uproot and tear down, to destroy and overthrow, to build and to plant."'
}

export default function CatalystPage() {
  return <GiftLayout gift={giftData} />
}

