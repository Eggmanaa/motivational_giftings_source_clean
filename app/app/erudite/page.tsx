
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { TreePine } from 'lucide-react'

const giftData = {
  name: 'The Erudite',
  subtitle: 'The Gift of Teaching',
  nextGift: { name: 'The Enthusiast', path: '/enthusiast' },
  prevGift: { name: 'The Servant of All', path: '/servant' },
  colors: {
    primary: 'bg-amber-800',
    secondary: 'bg-amber-50',
    text: 'text-amber-900',
    accent: 'bg-amber-100',
    gradient: 'from-amber-700 to-amber-900'
  },
  metaphor: {
    title: 'The Wisdom Tree',
    description: 'The tree represents the Erudite\'s deep, rooted, and life-giving approach to knowledge. The color Brown symbolizes the earthy, grounding nature of true wisdom—like rich soil that provides a foundation for growth. The deep roots of the tree symbolize their thorough research, the sturdy trunk represents their stable knowledge base, and the spreading branches offer the fruit of their wisdom to those who wish to learn from them.',
    icon: TreePine
  },
  profileSummary: 'Those blessed with the Gift of Teaching carry a divine hunger for truth and understanding. This is not merely intelligence but a sacred calling to learn with rigor, and then to share that knowledge with clarity and patience. They are natural scholars and mentors who find deep fulfillment in helping others grow in wisdom and see the world with greater clarity.',
  foundationalVerses: [
    'Romans 12:7: "The one who teaches, in his teaching."',
    '2 Timothy 2:15: "Do your best to present yourself to God as one approved, a worker who does not need to be ashamed and who correctly handles the word of truth."'
  ],
  descriptiveWords: ['Analytical', 'Thorough', 'Patient', 'Precise', 'Knowledgeable', 'Insightful'],
  coreFramework: {
    question: 'Is this subject worthy of my intellectual energy?',
    questionDescription: 'The Erudite filters the world through a lens of intellectual substance. Before investing their energy, they instinctively assess if a topic has sufficient depth and truth to justify the rigorous process of mastery.',
    energizer: 'Deep Study & Genuine Curiosity from Others',
    energizerDescription: 'They are energized by uninterrupted time for deep research and reflection. This energy is compounded when others show genuine curiosity and a sincere desire to learn what they have discovered.',
    drive: 'To Acquire & Disseminate Knowledge',
    driveDescription: 'They are driven by an insatiable desire to acquire a mastery-level understanding of complex subjects and feel a compulsion to disseminate that knowledge with clarity and precision.'
  },
  strengths: [
    {
      title: 'Intellectual Rigor',
      description: 'They possess a deep commitment to accuracy, researching subjects thoroughly to ensure their understanding is complete, precise, and built on a foundation of fact.'
    },
    {
      title: 'Clarity of Thought',
      description: 'They excel at breaking down complex and intimidating subjects into logical, understandable components, making knowledge accessible and clear for others.'
    },
    {
      title: 'Patient Mentorship',
      description: 'They are patient teachers who give others the time and space needed to learn, understanding that true growth in wisdom is a process, not an event.'
    },
    {
      title: 'Pattern Recognition',
      description: 'Their analytical nature allows them to see connections and underlying principles that others often miss, bringing insightful clarity to complex problems.'
    }
  ],
  challenges: [
    {
      title: 'Analysis Paralysis',
      description: 'They can become so focused on gathering information and thinking through every nuance that they struggle to take timely action.'
    },
    {
      title: 'Intellectual Pride',
      description: 'Their deep knowledge can sometimes lead to impatience or condescension toward those who don\'t share their commitment to accuracy.'
    },
    {
      title: 'Tendency Toward Isolation',
      description: 'They can become so absorbed in their studies and research that they neglect relationships.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Thorough Analysis vs. Swift Intuition' },
    { gift: 'Servant of All', conflict: 'Prolonged Analysis vs. Decisive Action' },
    { gift: 'Enthusiast', conflict: 'Quiet Contemplation vs. Enthusiastic Expression' },
    { gift: 'Lover', conflict: 'Head-Level Logic vs. Heart-Level Feeling' },
    { gift: 'Strategist', conflict: 'Comprehensive Analysis vs. Decisive Action' },
    { gift: 'Host', conflict: 'Theoretical Exploration vs. Practical Investment' }
  ],
  leadershipStyle: {
    title: 'The Wise Teacher',
    description: 'Erudite leaders lead through wisdom, clarity, and the intellectual development of their team. They don\'t just give answers; they teach people how to think.',
    characteristics: ['Mentoring Focus', 'Clarity of Communication', 'Evidence-Based Decisions', 'Fostering Learning Culture', 'Principled Guidance']
  },
  interactions: [
    'Ask them thoughtful questions and show a genuine interest in what they are studying.',
    'Give them time and space to think before expecting an answer.',
    'Appreciate their desire for accuracy and don\'t dismiss their attention to detail.',
    'Bring them interesting problems to analyze and puzzles to solve.'
  ],
  combinations: [
    {
      title: 'Erudite-Catalyst (The Principled Reformer)',
      description: 'A powerful combination of intuitive truth-telling and rigorous intellectual honesty. This person doesn\'t just challenge the status quo; they do it with well-researched facts and a clear, logical case that is difficult to refute.'
    },
    {
      title: 'Erudite-Servant (The Meticulous Craftsman)',
      description: 'This person combines practical, hands-on skill with a deep commitment to precision and accuracy. They are the master craftspeople who not only do the work but do it with an expert\'s knowledge and a dedication to getting every detail right.'
    },
    {
      title: 'Erudite-Host (The Wise Investor)',
      description: 'This individual combines a deep understanding of data and principles with a talent for resource management. They make prudent, well-researched decisions about how to invest time, money, and energy for the most fruitful and sustainable outcomes.'
    }
  ],
  commission: 'Proverbs 4:7: "The beginning of wisdom is this: Get wisdom. Though it cost all you have, get understanding."'
}

export default function EruditePage() {
  return <GiftLayout gift={giftData} />
}
