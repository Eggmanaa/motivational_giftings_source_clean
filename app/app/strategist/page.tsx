
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { Anchor } from 'lucide-react'

const giftData = {
  name: 'The Strategist',
  subtitle: 'The Gift of Leadership',
  nextGift: { name: 'The Lover', path: '/lover' },
  prevGift: { name: 'The Host', path: '/host' },
  colors: {
    primary: 'bg-gray-600',
    secondary: 'bg-gray-50',
    text: 'text-gray-900',
    accent: 'bg-gray-100',
    gradient: 'from-gray-500 to-gray-700'
  },
  metaphor: {
    title: 'The Ship\'s Helm',
    description: 'The ship\'s wheel represents the Strategist\'s ability to set a clear direction, navigate complex challenges, and steer a group toward a specific destination. The color Platinum symbolizes the rare, precious, and enduring nature of their leadership. Just as a captain uses the helm to guide a ship safely through storms, the Strategist provides the decisive guidance needed to turn vision into reality.',
    icon: Anchor
  },
  profileSummary: 'Those blessed with the Gift of Leadership carry a divine capacity to see future possibilities and architect the systems required to make them a reality. This is not merely management but a sacred calling to create vision, build effective teams, and guide others toward significant accomplishments. Their love is developmental—they love people by investing in their growth and helping them succeed.',
  foundationalVerses: [
    'Romans 12:8: "The one who leads, with diligence."',
    'Proverbs 29:18a: "Where there is no vision, the people perish."'
  ],
  descriptiveWords: ['Decisive', 'Goal-oriented', 'Authoritative', 'Systematic', 'Developmental', 'Architectural'],
  coreFramework: {
    question: 'Where are we going, and what is the best way to get there?',
    questionDescription: 'The Strategist sees the world through a lens of vision and execution, instinctively assessing the ultimate goal and then architecting the most effective path to achieve it.',
    energizer: 'Team Alignment & Measurable Progress',
    energizerDescription: 'They are energized when the team is aligned with the vision and working together cohesively. Seeing measurable progress toward clear objectives fuels their drive.',
    drive: 'To Architect Success',
    driveDescription: 'They are compelled to provide direction, create order from chaos, and build systems that produce sustainable excellence, developing people and frameworks that succeed long-term.'
  },
  strengths: [
    {
      title: 'Visionary Clarity',
      description: 'They possess an exceptional ability to see the "big picture," envisioning a clear destination and identifying the critical path to get there.'
    },
    {
      title: 'Decisive Guidance',
      description: 'They are not paralyzed by complexity and can make confident, timely decisions that provide clear direction for the team.'
    },
    {
      title: 'System Architecture',
      description: 'Their true genius lies in building robust systems, processes, and structures that create order and enable sustainable success.'
    },
    {
      title: 'A Heart for Development',
      description: 'They see leadership as a stewardship, finding deep fulfillment in developing the potential of others and empowering them to become leaders.'
    }
  ],
  challenges: [
    {
      title: 'Focus on the Plan, Not the People',
      description: 'They can become so focused on the strategy that they lose touch with the needs of individuals on their team.'
    },
    {
      title: 'Impatience with Misalignment',
      description: 'They can become frustrated with those who don\'t share their vision, pace, or commitment level.'
    },
    {
      title: 'Vulnerability to Work-Life Imbalance',
      description: 'Their intense drive to achieve goals can lead them to neglect personal relationships and well-being.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'The Master Plan vs. Impulsive Revolution' },
    { gift: 'Servant of All', conflict: 'The Grand Plan vs. Immediate Needs' },
    { gift: 'Enthusiast', conflict: 'The Fixed Agenda vs. Spontaneous Connection' },
    { gift: 'Lover', conflict: 'The Plan\'s Progress vs. People\'s Feelings' },
    { gift: 'Erudite', conflict: 'Decisive Action vs. Comprehensive Analysis' },
    { gift: 'Host', conflict: 'Visionary Spending vs. Financial Prudence' }
  ],
  leadershipStyle: {
    title: 'Strategic Architect',
    description: 'Strategist leaders lead through vision, planning, and systematic execution.',
    characteristics: ['Visionary Planning', 'Strategic Thinking', 'System Building', 'Team Development', 'Goal Achievement']
  },
  interactions: [
    'Respect their time and come to meetings prepared and on-topic.',
    'When you have a new idea, show how it aligns with the larger vision.',
    'Trust their leadership and commit fully to the team\'s shared goals.',
    'Ask them for guidance on your own growth and development.'
  ],
  combinations: [
    {
      title: 'Strategist-Catalyst (The Visionary Architect)',
      description: 'A potent combination of "why" and "how." This person not only has the visionary clarity to see what needs to be transformed (Catalyst) but also the architectural mind to design the long-term, systematic plan to make it happen (Strategist).'
    },
    {
      title: 'Strategist-Servant (The Master Implementer)',
      description: 'This is the person who makes the big plan a reality. While the Strategist architects the vision, the Servant\'s influence ensures that the plan is broken down into practical steps and that every task is executed with excellence and accountability.'
    },
    {
      title: 'Strategist-Host (The Kingdom Builder)',
      description: 'This powerful pairing combines the Host\'s ability to generate and steward resources with the Strategist\'s ability to create a long-range vision. They don\'t just fund projects; they build enduring institutions, businesses, and ministries.'
    }
  ],
  commission: 'Luke 14:28-30: "For which of you, desiring to build a tower, does not first sit down and count the cost, whether he has enough to complete it? Otherwise, when he has laid a foundation and is not able to finish, all who see it begin to mock him, saying, \'This man began to build and was not able to finish.\'"'
}

export default function StrategistPage() {
  return <GiftLayout gift={giftData} />
}
