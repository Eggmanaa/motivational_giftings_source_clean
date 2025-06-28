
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
    primary: 'bg-[#eaa80e]',
    secondary: 'bg-[#482604]',
    accent: 'bg-[#1b0b04]',
    light: 'bg-yellow-50',
    text: 'text-[#482604]',
    gradient: 'from-[#eaa80e] to-[#482604]'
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
    questionDescription: 'The Servant naturally identifies practical gaps and immediately moves to fill them. They instinctively see what others miss and take ownership of ensuring nothing falls through the cracks.',
    energizer: 'Diligent Work Ethic',
    energizerDescription: 'Servants are energized by productivity and the tangible results of hard work. They thrive in environments where effort is valued and practical needs are prioritized.',
    drive: 'Practical Service',
    driveDescription: 'They are compelled to meet immediate, practical needs through hands-on action, finding deep fulfillment in work that directly benefits others and makes a tangible difference.'
  },
  strengths: [
    {
      title: 'Unwavering Dependability',
      description: 'They consistently follow through on commitments and can be trusted to complete tasks with excellence, even when no one is watching.'
    },
    {
      title: 'Practical Problem-Solving',
      description: 'They have an innate ability to see practical solutions and implement them efficiently, often fixing problems others don\'t even notice.'
    },
    {
      title: 'Selfless Work Ethic',
      description: 'They find genuine satisfaction in hard work done for others\' benefit, often going above and beyond what is required or expected.'
    },
    {
      title: 'Detail-Oriented Excellence',
      description: 'They naturally pay attention to details that others overlook, ensuring that work is done right the first time with thoroughness and care.'
    }
  ],
  challenges: [
    {
      title: 'Resentment Toward the Uncommitted',
      description: 'Their strong work ethic can lead to frustration with those who don\'t share their level of commitment or follow-through.'
    },
    {
      title: 'Difficulty Saying No',
      description: 'Their servant heart can lead to overcommitment, taking on more than they can handle while struggling to set healthy boundaries.'
    },
    {
      title: 'Feeling Undervalued',
      description: 'Because their work is often behind-the-scenes, they may struggle with feeling unnoticed or unappreciated for their contributions.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Steady Process vs. Disruptive Change' },
    { gift: 'Enthusiast', conflict: 'Task Focus vs. Relationship Focus' },
    { gift: 'Lover', conflict: 'Justice vs. Mercy' },
    { gift: 'Strategist', conflict: 'Immediate Action vs. Long-term Planning' },
    { gift: 'Erudite', conflict: 'Practical Application vs. Theoretical Knowledge' },
    { gift: 'Host', conflict: 'Work Ethic vs. Strategic Investment' }
  ],
  leadershipStyle: {
    title: 'Servant Leadership',
    description: 'Service-oriented leaders lead by example, earning respect through consistent action and practical wisdom.',
    characteristics: ['Leading by Example', 'Practical Solutions', 'Team Support', 'Consistent Reliability', 'Humble Authority']
  },
  interactions: [
    'Give them clear, practical tasks with defined outcomes.',
    'Recognize and appreciate their behind-the-scenes contributions.',
    'Don\'t micromanage; they work best when trusted to complete tasks their way.',
    'Help them set boundaries to prevent overcommitment and burnout.'
  ],
  combinations: [
    {
      title: 'Servant-Catalyst (The Revolutionary Worker)',
      description: 'This combination produces someone who doesn\'t just talk about change but works tirelessly to implement it. They challenge systems through their actions, demonstrating better ways through practical excellence and persistent effort.'
    },
    {
      title: 'Servant-Erudite (The Practical Scholar)',
      description: 'This blend creates individuals who not only learn deeply but apply their knowledge practically. They bridge the gap between theory and application, making complex ideas accessible through hands-on demonstration and practical implementation.'
    },
    {
      title: 'Servant-Enthusiast (The Supportive Encourager)',
      description: 'This combination produces people who build others up through both words and actions. They don\'t just cheer people on; they roll up their sleeves and help practically, offering encouragement through tangible support and unwavering reliability.'
    },
    {
      title: 'Servant-Lover (The Compassionate Helper)',
      description: 'This blend creates individuals who serve with exceptional tenderness and emotional intelligence. They not only meet practical needs but do so with deep empathy, ensuring that their service also ministers to the heart and dignity of those they help.'
    },
    {
      title: 'Servant-Strategist (The Systematic Builder)',
      description: 'This combination produces leaders who build lasting systems through patient, methodical work. They combine visionary thinking with practical implementation, creating sustainable structures that serve others long-term.'
    },
    {
      title: 'Servant-Host (The Practical Steward)',
      description: 'This blend combines hands-on service with wise resource management. They not only work hard but work smart, multiplying their impact through strategic use of time, energy, and resources while maintaining their commitment to practical excellence.'
    }
  ],
  commission: 'Mark 10:43-44: "Not so with you. Instead, whoever wants to become great among you must be your servant, and whoever wants to be first must be slave of all."'
}

export default function ServantPage() {
  return <GiftLayout gift={giftData} />
}
