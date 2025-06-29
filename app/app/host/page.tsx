

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Building, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Host',
  subtitle: 'The Gift of Giving',
  nextGift: { name: 'The Strategist', path: '/strategist' },
  prevGift: { name: 'The Enthusiast', path: '/enthusiast' },
  logoPath: '/The Host The Gift of Giving Logo.png',
  colors: {
    primary: 'bg-green-600',
    secondary: 'bg-green-700',
    accent: 'bg-green-800',
    light: 'bg-green-50',
    text: 'text-green-900',
    gradient: 'from-green-600 to-green-800'
  },
  metaphor: {
    title: 'The Silo',
    description: 'The silo represents the strategic storage and distribution of resources for maximum impact. Like a grain silo that preserves harvest abundance for future seasons, those with the gift of giving understand how to steward resources wisely and release them strategically for the greatest benefit.',
    icon: Building
  },
  profileSummary: 'The Host understands that all resources are entrusted to them for the benefit of others through strategic stewardship. They are driven not by accumulation but by multiplication—finding ways to use what they have been given to empower others and create sustainable impact.',
  foundationalVerses: [
    'Romans 12:8 - "If it is giving, then give generously."',
    '2 Corinthians 9:7 - "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."'
  ],
  descriptiveWords: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant'],
  coreFramework: {
    question: 'How are we stewarding our resources?',
    questionDescription: 'The Host instinctively evaluates situations based on resource stewardship and the potential for strategic impact. They naturally think in terms of wise investment and generous multiplication.',
    energizer: 'Strategic Generosity',
    energizerDescription: 'Hosts are energized by opportunities to deploy resources in ways that empower others and create lasting impact. They thrive when they can see their giving multiply and benefit many.',
    drive: 'Resource Multiplication',
    driveDescription: 'They are compelled to steward resources wisely and give strategically to create maximum positive impact. Their greatest joy comes from seeing their generosity empower others to succeed and give in return.'
  },
  strengths: [
    {
      title: 'Strategic Generosity',
      description: 'They possess an exceptional ability to give in ways that create maximum impact and empower others to succeed and give in return.'
    },
    {
      title: 'Resource Wisdom',
      description: 'They have a natural understanding of how to manage, preserve, and multiply resources for long-term benefit rather than short-term gratification.'
    },
    {
      title: 'Empowerment Focus',
      description: 'They excel at using their resources to empower others, creating opportunities for people to develop their own capabilities and become successful.'
    },
    {
      title: 'Multiplication Mindset',
      description: 'They think in terms of creating systems and opportunities that multiply impact rather than simply meeting immediate needs.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Control Outcomes',
      description: 'Their strategic approach to giving can sometimes lead them to try to control how their gifts are used rather than trusting the recipients.'
    },
    {
      title: 'Difficulty with Spontaneous Giving',
      description: 'Their preference for strategic planning can make it challenging for them to respond to immediate, unplanned needs with flexibility.'
    },
    {
      title: 'Judgment of Poor Stewardship',
      description: 'They may become frustrated with others who don\'t share their commitment to wise resource management and strategic thinking.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Bold Risk vs. Wise Stewardship' },
    { gift: 'Servant', conflict: 'Direct Service vs. Resource Management' },
    { gift: 'Erudite', conflict: 'Knowledge vs. Practical Application' },
    { gift: 'Enthusiast', conflict: 'Emotional Connection vs. Resource Management' },
    { gift: 'Lover', conflict: 'Strategic Giving vs. Compassionate Response' },
    { gift: 'Strategist', conflict: 'Resource Investment vs. Vision Investment' }
  ],
  leadershipStyle: {
    title: 'Empowering Steward',
    description: 'Giving-oriented leaders inspire through strategic generosity and resource multiplication.',
    characteristics: ['Strategic Giving', 'Resource Development', 'Empowerment Leadership', 'Multiplication Focus', 'Stewardship Excellence']
  },
  interactions: [
    'Respect their desire to understand how resources will be used before committing.',
    'Show them the long-term impact and multiplication potential of projects.',
    'Don\'t pressure them for immediate decisions; they need time to consider strategic implications.',
    'Appreciate their commitment to wise stewardship and empowerment of others.'
  ],
  combinations: [
    {
      title: 'Host-Catalyst (The Resource-Backed Reformer)',
      description: 'This combination creates reformers who not only identify what needs to change but have the resources and wisdom to fund transformation. They multiply their prophetic impact through strategic investment in breakthrough solutions.'
    },
    {
      title: 'Host-Servant (The Generous Worker)',
      description: 'This blend produces individuals who combine faithful work with strategic generosity. They not only serve with their hands but also use resources wisely to multiply their impact and empower others to give as well.'
    },
    {
      title: 'Host-Erudite (The Resourceful Researcher)',
      description: 'This person combines deep learning with practical wisdom about resource management. They excel at research and educational projects that require both intellectual rigor and strategic stewardship of resources.'
    },
    {
      title: 'Host-Enthusiast (The Generous Connector)',
      description: 'This blend combines strategic giving with relational gifts. They excel at using resources to create experiences that build relationships and inspire people, making their generosity both strategic and personally meaningful.'
    },
    {
      title: 'Host-Lover (The Compassionate Provider)',
      description: 'This combination creates givers who combine strategic wisdom with deep empathy. They provide resources not just efficiently but with genuine care for the emotional well-being of those they serve.'
    },
    {
      title: 'Host-Strategist (The Visionary Investor)',
      description: 'This blend produces leaders who can both envision long-term impact and deploy resources strategically to achieve it. They excel at creating sustainable systems that multiply both vision and resources over time.'
    }
  ],
  commission: 'Acts 4:34-35: "There were no needy persons among them. For from time to time those who owned land or houses sold them, brought the money from the sales and put it at the apostles\' feet, and it was distributed to anyone who had need."'
}

export default function HostPage() {
  return <GiftLayout gift={giftData} />
}

