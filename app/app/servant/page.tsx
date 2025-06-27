
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { Wheat } from 'lucide-react'

const giftData = {
  name: 'The Servant of All',
  subtitle: 'The Gift of Service',
  nextGift: { name: 'The Erudite', path: '/erudite' },
  prevGift: { name: 'The Catalyst', path: '/catalyst' },
  colors: {
    primary: 'bg-yellow-600',
    secondary: 'bg-yellow-50',
    text: 'text-yellow-900',
    accent: 'bg-yellow-100',
    gradient: 'from-yellow-600 to-yellow-800'
  },
  metaphor: {
    title: 'The Harvester',
    description: 'The harvester represents the culmination of faithful, dedicated work that brings forth abundant results. The color Construction Yellow symbolizes the industrious spirit and visible impact of this work. Like a harvester gathering the fruit of a long season of cultivation, those with the service gift bring projects to completion, ensuring others can enjoy the benefits of sustained effort.',
    icon: Wheat
  },
  profileSummary: 'Those with the Gift of Service possess a divine compulsion to meet practical needs through tangible action. They are natural sustainers, seeing what needs to be done while others are still in discussion. They provide the essential, often invisible, foundation that keeps families, organizations, and communities functioning smoothly, believing that faithful work is a primary expression of love.',
  foundationalVerses: [
    'Romans 12:7 - "If service, in our serving."',
    'Mark 10:43-44 - "Whoever wants to become great among you must be your servant, and whoever wants to be first must be slave of all."'
  ],
  descriptiveWords: ['Industrious', 'Hands-on', 'Consistent', 'Meticulous', 'Supportive', 'Conscientious'],
  coreFramework: {
    question: 'What needs to be done, and who is doing it?',
    questionDescription: 'The service-gifted are driven by an internal question that constantly scans their environment for practical needs and assesses whether everyone is contributing fairly.',
    energizer: 'Visible Recognition & Shared Effort',
    energizerDescription: 'They are energized when their practical contributions are specifically noticed and genuinely recognized, and they thrive when others step up to help.',
    drive: 'Tangible Results',
    driveDescription: 'They are driven by the deep satisfaction of completing a task, solving a practical problem, and seeing the high-quality result of their labor.'
  },
  strengths: [
    {
      title: 'Unwavering Dependability',
      description: 'When they commit to a task, they can be counted on to follow through with excellence and responsibility.'
    },
    {
      title: 'Practical Wisdom',
      description: 'They possess a unique ability to see the most practical and efficient way to solve real-world problems.'
    },
    {
      title: 'A Heart of Helps',
      description: 'They have a genuine desire to assist others and find deep fulfillment in providing the supportive infrastructure that enables team success.'
    },
    {
      title: 'Commitment to Excellence',
      description: 'They are driven by an internal standard of excellence and take pride in completing any task well.'
    }
  ],
  challenges: [
    {
      title: 'A Tendency Toward Over-Commitment',
      description: 'Their acute awareness of needs can lead them to take on too much, resulting in burnout.'
    },
    {
      title: 'Struggle with Perfectionism',
      description: 'Their commitment to excellence can become an unhealthy focus on getting every detail right, creating stress.'
    },
    {
      title: 'Vulnerability to a Martyrdom Complex',
      description: 'They can feel unappreciated or taken for granted, leading to resentment.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Orderly Process vs. Abrupt Disruption' },
    { gift: 'Enthusiast', conflict: 'Practical Tasks vs. Relational Focus' },
    { gift: 'Lover', conflict: 'Tangible Help vs. Emotional Presence' },
    { gift: 'Strategist', conflict: 'Immediate Needs vs. The Grand Plan' },
    { gift: 'Erudite', conflict: 'Decisive Action vs. Prolonged Analysis' },
    { gift: 'Host', conflict: 'Equitable Contribution vs. Lavish Provision' }
  ],
  leadershipStyle: {
    title: 'Servant Leader',
    description: 'Service leaders lead through humble example and dedicated support.',
    characteristics: ['Leading by Example', 'Practical Problem-Solving', 'Supportive Infrastructure', 'Attention to Detail', 'Consistent Follow-Through']
  },
  interactions: [
    'Express specific, genuine appreciation for their practical acts of service.',
    'Do your part; they are most at ease when effort is shared.',
    'Provide clear expectations and the tools they need to do the job well.',
    'Don\'t be careless or create messes they will feel compelled to clean up.'
  ],
  combinations: [
    {
      title: 'Servant-Catalyst (The Practical Pioneer)',
      description: 'This blend grounds the Catalyst\'s revolutionary ideas in tangible action. They don\'t just talk about changing the world; they roll up their sleeves and start building, inspiring others through their own diligent work ethic.'
    },
    {
      title: 'Servant-Erudite (The Meticulous Craftsman)',
      description: 'This person combines practical, hands-on skill with a deep commitment to precision and accuracy. They are the master craftspeople who not only do the work but do it with an expert\'s knowledge and a dedication to getting every detail right.'
    },
    {
      title: 'Servant-Host (The Faithful Steward)',
      description: 'A powerful combination of diligence and generosity. They work hard to manage and multiply resources (Host) so that they can more effectively meet the practical, hands-on needs they see all around them (Servant).'
    }
  ],
  commission: 'Mark 10:43-44: "Whoever wants to become great among you must be your servant, and whoever wants to be first must be slave of all."'
}

export default function ServantPage() {
  return <GiftLayout gift={giftData} />
}
