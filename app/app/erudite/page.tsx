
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
    primary: 'bg-[#8B4513]',
    secondary: 'bg-[#DAA520]',
    accent: 'bg-[#B8860B]',
    light: 'bg-amber-50',
    text: 'text-[#8B4513]',
    gradient: 'from-[#8B4513] to-[#B8860B]'
  },
  metaphor: {
    title: 'The Ancient Oak',
    description: 'The Ancient Oak represents deep-rooted knowledge that grows slowly but surely, branching out into many areas of understanding. Like a majestic oak that provides shelter and sustenance, those with the gift of teaching offer wisdom, insight, and intellectual nourishment to all who seek truth.',
    icon: TreePine
  },
  profileSummary: 'The Erudite carries a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity. They are intellectual architects who build bridges between complex concepts and practical understanding, driven by an insatiable curiosity and a commitment to accuracy.',
  foundationalVerses: [
    'Romans 12:7 - "If it is teaching, then teach."',
    '2 Timothy 2:15 - "Study to show yourself approved, a worker who does not need to be ashamed, rightly dividing the word of truth."'
  ],
  descriptiveWords: ['Analytical', 'Thorough', 'Patient', 'Precise', 'Knowledgeable', 'Insightful'],
  coreFramework: {
    question: 'Is this subject worthy of my intellectual energy?',
    questionDescription: 'The Erudite carefully evaluates whether a topic merits deep investigation. They don\'t pursue knowledge for its own sake but seek understanding that has lasting value and practical application.',
    energizer: 'Pursuit of Deep Understanding',
    energizerDescription: 'Erudites are energized by intellectual discovery and the process of learning. They thrive when given time and space to research, analyze, and understand complex subjects thoroughly.',
    drive: 'Knowledge and Truth',
    driveDescription: 'They are compelled to seek truth through rigorous study and to share that knowledge with clarity and precision, ensuring that understanding is built on solid foundations.'
  },
  strengths: [
    {
      title: 'Intellectual Rigor',
      description: 'They approach learning with systematic thoroughness, ensuring that their understanding is based on solid research and careful analysis.'
    },
    {
      title: 'Clear Communication',
      description: 'They have a gift for making complex concepts understandable, breaking down difficult ideas into digestible, logical progressions.'
    },
    {
      title: 'Patient Scholarship',
      description: 'They are willing to invest the time necessary for deep understanding, not rushing to conclusions but building knowledge carefully and methodically.'
    },
    {
      title: 'Wisdom Application',
      description: 'Beyond just accumulating facts, they understand how to apply knowledge practically and help others benefit from their insights.'
    }
  ],
  challenges: [
    {
      title: 'Analysis Paralysis',
      description: 'Their desire for thoroughness can sometimes prevent timely decision-making or action, as they feel the need to research everything completely.'
    },
    {
      title: 'Intellectual Pride',
      description: 'Their deep knowledge can sometimes lead to condescension toward those who haven\'t studied as thoroughly or don\'t share their intellectual curiosity.'
    },
    {
      title: 'Isolation in Study',
      description: 'Their love of learning can lead to social withdrawal, preferring books and research to relational interaction, potentially missing important interpersonal connections.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Thorough Analysis vs. Swift Action' },
    { gift: 'Servant', conflict: 'Theoretical Knowledge vs. Practical Application' },
    { gift: 'Enthusiast', conflict: 'Objective Truth vs. Relational Harmony' },
    { gift: 'Lover', conflict: 'Logical Precision vs. Emotional Sensitivity' },
    { gift: 'Strategist', conflict: 'Deep Research vs. Strategic Timing' },
    { gift: 'Host', conflict: 'Academic Pursuit vs. Resource Stewardship' }
  ],
  leadershipStyle: {
    title: 'Wisdom-Based Authority',
    description: 'Teaching-oriented leaders lead through knowledge, insight, and the ability to help others understand complex situations.',
    characteristics: ['Knowledge-Based Decisions', 'Thoughtful Analysis', 'Clear Communication', 'Patient Mentoring', 'Research-Driven Planning']
  },
  interactions: [
    'Give them time to research and think before expecting decisions or opinions.',
    'Respect their need for accuracy and don\'t pressure them to speak before they\'re ready.',
    'Engage them in meaningful, substantive conversations about topics they care about.',
    'Value their insights and create opportunities for them to share their knowledge.'
  ],
  combinations: [
    {
      title: 'Erudite-Catalyst (The Revolutionary Scholar)',
      description: 'This combination produces individuals who challenge systems with well-researched facts and intellectual honesty. They don\'t just intuitively know something is wrong; they can prove it with data and propose evidence-based solutions.'
    },
    {
      title: 'Erudite-Servant (The Practical Academic)',
      description: 'This blend creates people who not only learn deeply but apply their knowledge practically. They bridge the gap between theory and application, ensuring that their research benefits others through tangible, hands-on implementation.'
    },
    {
      title: 'Erudite-Enthusiast (The Inspiring Teacher)',
      description: 'This combination produces educators who make learning exciting and relational. They combine deep knowledge with the ability to connect with people, making complex subjects accessible and inspiring others to pursue their own learning journey.'
    },
    {
      title: 'Erudite-Lover (The Compassionate Scholar)',
      description: 'This blend creates individuals who pursue knowledge with deep empathy for how it affects people. They research not just for understanding but to help heal and restore, ensuring that their learning serves the emotional and spiritual needs of others.'
    },
    {
      title: 'Erudite-Strategist (The Visionary Researcher)',
      description: 'This combination produces long-term thinkers who use research to inform strategic planning. They don\'t just study the present but investigate trends and possibilities to help organizations make wise, future-oriented decisions.'
    },
    {
      title: 'Erudite-Host (The Resource-Wise Scholar)',
      description: 'This blend combines intellectual pursuit with strategic resource management. They understand how to invest in learning and knowledge-building in ways that multiply wisdom and benefit the broader community through well-stewardarded intellectual resources.'
    }
  ],
  commission: 'Ezra 7:10: "For Ezra had devoted himself to the study and observance of the Law of the Lord, and to teaching its decrees and laws in Israel."'
}

export default function EruditePage() {
  return <GiftLayout gift={giftData} />
}
