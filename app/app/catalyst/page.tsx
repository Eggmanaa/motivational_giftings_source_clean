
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
    primary: 'bg-[#581a11]',
    secondary: 'bg-[#de370b]',
    accent: 'bg-[#a0230e]',
    light: 'bg-red-50',
    text: 'text-[#581a11]',
    gradient: 'from-[#581a11] to-[#de370b]'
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
  combinations: [
    {
      title: 'Catalyst-Servant (The Practical Pioneer)',
      description: 'This blend grounds the Catalyst\'s revolutionary ideas in tangible action. They don\'t just talk about changing the world; they roll up their sleeves and start building, inspiring others through their own diligent work ethic.'
    },
    {
      title: 'Catalyst-Erudite (The Principled Reformer)',
      description: 'A powerful combination of intuitive truth-telling and rigorous intellectual honesty. This person doesn\'t just challenge the status quo; they do it with well-researched facts and a clear, logical case that is difficult to refute.'
    },
    {
      title: 'Catalyst-Enthusiast (The Rallying Reformer)',
      description: 'This individual blends the Catalyst\'s disruptive truth with the Enthusiast\'s infectious optimism. They have a unique ability to call out what\'s wrong while simultaneously painting a compelling, hopeful picture of the future that rallies people to the cause with passion.'
    },
    {
      title: 'Catalyst-Lover (The Compassionate Revolutionary)',
      description: 'This blend creates someone who can challenge systems with deep empathy for the people within them. They fight for transformation not from anger but from love, ensuring that their revolutionary changes prioritize human dignity and emotional healing.'
    },
    {
      title: 'Catalyst-Strategist (The Systematic Transformer)',
      description: 'This combination produces visionaries who can both see what needs to change and architect the long-term systems to make it happen. They bring both prophetic insight and strategic planning to create sustainable, revolutionary change.'
    },
    {
      title: 'Catalyst-Host (The Resource-Backed Reformer)',
      description: 'This blend combines revolutionary vision with strategic resource deployment. They don\'t just identify what needs to change; they have the wisdom and means to fund the transformation, multiplying their impact through generous, strategic investment in breakthrough solutions.'
    }
  ],
  commission: 'Jeremiah 1:10: "See, today I appoint you over nations and kingdoms to uproot and tear down, to destroy and overthrow, to build and to plant."'
}

export default function CatalystPage() {
  return <GiftLayout gift={giftData} />
}
