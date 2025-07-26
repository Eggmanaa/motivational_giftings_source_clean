

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { TreePine, BookOpen, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Erudite',
  subtitle: 'The Gift of Teaching',
  nextGift: { name: 'The Enthusiast', path: '/enthusiast' },
  prevGift: { name: 'The Servant of All', path: '/servant' },
  logoPath: '/The Erudite The Gift of the Teacher Logo.png',
  colors: {
    primary: 'bg-orange-800',
    secondary: 'bg-yellow-600',
    accent: 'bg-yellow-700',
    light: 'bg-orange-50',
    text: 'text-orange-900',
    gradient: 'from-orange-800 to-yellow-700'
  },
  metaphor: {
    title: 'The Ancient Oak',
    description: 'The Ancient Oak represents the deep-rooted wisdom and enduring strength of the teaching gift. Like an oak that grows slowly but stands for centuries, those with the gift of teaching develop profound understanding over time and become sources of reliable wisdom for generations.',
    icon: TreePine
  },
  profileSummary: 'The Erudite carries a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity. They are driven by an insatiable curiosity and a commitment to intellectual honesty that makes them trusted sources of wisdom and insight.',
  foundationalVerses: [
    'Romans 12:7 - "If it is serving, then serve; if it is teaching, then teach."',
    '2 Timothy 2:15 - "Study to show yourself approved to God, a worker who does not need to be ashamed and who correctly handles the word of truth."'
  ],
  descriptiveWords: ['Analytical', 'Thorough', 'Patient', 'Precise', 'Knowledgeable', 'Insightful'],
  coreFramework: {
    question: 'Is this subject worthy of my intellectual energy?',
    questionDescription: 'The Erudite instinctively evaluates information and opportunities based on their intellectual merit and potential for deep understanding. They are selective about where they invest their mental energy, preferring depth over breadth.',
    energizer: 'Pursuit of Deep Understanding',
    energizerDescription: 'Erudites are energized by the process of learning, researching, and gaining mastery over complex subjects. They thrive in environments that value knowledge and intellectual rigor.',
    drive: 'Knowledge and Truth',
    driveDescription: 'They are compelled to seek truth through systematic study and to share their discoveries with others. Their greatest satisfaction comes from achieving deep understanding and helping others learn.'
  },
  strengths: [
    {
      title: 'Intellectual Rigor',
      description: 'They possess an exceptional commitment to thorough research and logical analysis that ensures their conclusions are well-founded and trustworthy.'
    },
    {
      title: 'Patient Teaching Ability',
      description: 'They have a natural gift for breaking down complex concepts and presenting them in ways that others can understand and apply.'
    },
    {
      title: 'Commitment to Accuracy',
      description: 'They are driven by a desire for precision and truth that makes them reliable sources of information and wisdom.'
    },
    {
      title: 'Deep Curiosity',
      description: 'They possess an insatiable hunger for learning that drives them to continuously expand their knowledge and understanding.'
    }
  ],
  challenges: [
    {
      title: 'Analysis Paralysis',
      description: 'Their desire for thoroughness can sometimes prevent them from taking action or making decisions in a timely manner.'
    },
    {
      title: 'Impatience with Shallow Thinking',
      description: 'They may become frustrated with others who don\'t share their commitment to intellectual rigor and deep analysis.'
    },
    {
      title: 'Tendency to Intellectualize Emotions',
      description: 'They may struggle to connect with others on an emotional level, preferring logical analysis over emotional processing.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Swift Intuition vs. Thorough Analysis' },
    { gift: 'Servant', conflict: 'Action vs. Analysis' },
    { gift: 'Enthusiast', conflict: 'Relationship vs. Research' },
    { gift: 'Lover', conflict: 'Logic vs. Emotion' },
    { gift: 'Strategist', conflict: 'Present Understanding vs. Future Vision' },
    { gift: 'Host', conflict: 'Knowledge vs. Practical Application' }
  ],
  leadershipStyle: {
    title: 'Thoughtful Authority',
    description: 'Teaching-oriented leaders guide through expertise and careful analysis.',
    characteristics: ['Knowledge-Based Authority', 'Methodical Planning', 'Educational Leadership', 'Research-Driven Decisions', 'Intellectual Mentoring']
  },
  interactions: [
    'Respect their need for time to think and research before making decisions.',
    'Value their expertise and seek their input on complex matters.',
    'Don\'t rush them into quick decisions; they need time to analyze properly.',
    'Appreciate their commitment to accuracy and thoroughness.'
  ],
  archetypes: [
    {
      name: 'The Apex Visionary',
      description: 'Combining the Erudite\'s intellectual depth with the Catalyst\'s transformational vision and the Strategist\'s systematic approach, this archetype represents scholarly leadership at its finest. They research deeply, see clearly what needs to change, and create comprehensive plans for transformation.'
    },
    {
      name: 'The Principled Reformer',
      description: 'This archetype blends deep learning with prophetic insight and practical service, creating reformers who challenge systems with both intellectual rigor and committed action. They research the truth and implement change through diligent work.'
    },
    {
      name: 'The Scholarly Investor',
      description: 'Merging intellectual depth with prophetic vision and wise resource management, this archetype makes strategic investments based on thorough research and transformational insight.'
    },
    {
      name: 'The Insightful Inspirer',
      description: 'This archetype combines scholarly depth with transformational vision and inspirational communication, creating educators who can both understand complex truths and motivate others to embrace necessary change.'
    },
    {
      name: 'The Compassionate Sage',
      description: 'Blending intellectual wisdom with prophetic insight and merciful understanding, this archetype teaches truth with both scholarly depth and deep compassion for students and learners.'
    },
    {
      name: 'The Master Craftsman',
      description: 'This archetype combines deep learning with strategic planning and practical service, creating skilled practitioners who master their craft through both intellectual understanding and systematic implementation.'
    },
    {
      name: 'The Prudent Architect',
      description: 'Merging scholarly depth with strategic vision and wise resource management, this archetype designs and builds systems based on thorough research and careful stewardship of resources.'
    },
    {
      name: 'The Engaging Mentor',
      description: 'This archetype blends intellectual depth with strategic thinking and inspirational communication, creating mentors who guide others through both wisdom and motivational leadership.'
    },
    {
      name: 'The Wise Shepherd',
      description: 'Combining scholarly understanding with strategic leadership and merciful compassion, this archetype guides others with both intellectual wisdom and caring protection.'
    },
    {
      name: 'The Faithful Steward',
      description: 'This archetype merges deep learning with practical service and wise resource management, creating stewards who serve faithfully through both intellectual understanding and generous provision.'
    },
    {
      name: 'The Affectionate Counselor',
      description: 'Blending scholarly depth with inspirational encouragement and merciful love, this archetype counsels others with both intellectual wisdom and deep emotional care.'
    },
    {
      name: 'The Meticulous Motivator',
      description: 'This archetype combines intellectual rigor with practical service and enthusiastic encouragement, motivating others through both scholarly precision and inspiring action.'
    },
    {
      name: 'The Wise Caretaker',
      description: 'Merging deep learning with practical service and merciful compassion, this archetype cares for others through both intellectual understanding and loving, practical support.'
    },
    {
      name: 'The Prudent Mentor',
      description: 'This archetype blends scholarly wisdom with generous resource sharing and inspirational guidance, mentoring others through both intellectual depth and encouraging investment.'
    },
    {
      name: 'The Benevolent Counselor',
      description: 'Combining intellectual depth with wise resource management and merciful love, this archetype counsels others with both scholarly insight and generous, compassionate support.'
    }
  ],
  commission: 'Ezra 7:10: "For Ezra had devoted himself to the study and observance of the Law of the Lord, and to teaching its decrees and laws in Israel."'
}

export default function EruditePage() {
  return <GiftLayout gift={giftData} />
}

