
'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Building2, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Host',
  subtitle: 'The Gift of Giving',
  nextGift: { name: 'The Strategist', path: '/strategist' },
  prevGift: { name: 'The Enthusiast', path: '/enthusiast' },
  logoPath: '/The Host The Gift of Giving Logo.png',
  colors: {
    primary: 'bg-[#052e1d]',
    secondary: 'bg-[#33b575]',
    accent: 'bg-[#0d804c]',
    light: 'bg-green-50',
    text: 'text-[#052e1d]',
    gradient: 'from-[#052e1d] to-[#33b575]'
  },
  metaphor: {
    title: 'The Silo',
    description: 'The silo represents the wise storage and strategic distribution of resources. Like a grain silo that preserves the harvest and releases it at the right time, those with the gift of giving understand how to steward resources wisely and deploy them for maximum kingdom impact.',
    icon: Building2
  },
  profileSummary: 'The Host understands that all resources are entrusted to them for the benefit of others through strategic stewardship. They are resource multipliers who find deep joy in empowering others through generous, thoughtful investment of time, money, and energy.',
  foundationalVerses: [
    'Romans 12:8 - "If it is giving, then give generously."',
    '2 Corinthians 9:7 - "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."'
  ],
  descriptiveWords: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant'],
  coreFramework: {
    question: 'How are we stewarding our resources?',
    questionDescription: 'The Host constantly evaluates how time, money, and energy are being used and looks for opportunities to deploy resources more strategically for greater kingdom impact.',
    energizer: 'Strategic Generosity',
    energizerDescription: 'Hosts are energized by opportunities to give wisely and see their resources multiply in the lives of others. They thrive when they can invest in people and causes that will create lasting impact.',
    drive: 'Resource Multiplication',
    driveDescription: 'They are compelled to steward and multiply resources strategically, finding fulfillment in empowering others and creating opportunities through generous, well-planned investment.'
  },
  strengths: [
    {
      title: 'Strategic Thinking',
      description: 'They have an intuitive ability to see how resources can be deployed for maximum impact, thinking beyond immediate needs to long-term multiplication.'
    },
    {
      title: 'Generous Heart',
      description: 'They find genuine joy in giving and empowering others, often giving more than seems reasonable because they trust in God\'s provision and abundance.'
    },
    {
      title: 'Wise Stewardship',
      description: 'They understand the responsibility that comes with resources and are careful to use them wisely, avoiding waste while being generous where it matters most.'
    },
    {
      title: 'Empowerment Focus',
      description: 'Their giving goes beyond meeting needs; they invest in ways that help others become self-sufficient and able to give to others in turn.'
    }
  ],
  challenges: [
    {
      title: 'Over-Investment in Unworthy Causes',
      description: 'Their generous nature can sometimes lead them to invest in people or projects that aren\'t good stewards of their resources, leading to disappointment.'
    },
    {
      title: 'Attachment to Outcomes',
      description: 'They may struggle when their generous investments don\'t produce the expected results, forgetting that their role is to give faithfully, not control outcomes.'
    },
    {
      title: 'Judgment of Poor Stewardship',
      description: 'Their high standards for resource management can lead to criticism of others who don\'t handle money or resources as carefully as they do.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Wise Stewardship vs. Bold Risk-Taking' },
    { gift: 'Servant', conflict: 'Strategic Investment vs. Direct Service' },
    { gift: 'Erudite', conflict: 'Resource Stewardship vs. Academic Investment' },
    { gift: 'Enthusiast', conflict: 'Resource Stewardship vs. Relational Investment' },
    { gift: 'Lover', conflict: 'Strategic Giving vs. Compassionate Response' },
    { gift: 'Strategist', conflict: 'Generous Investment vs. Systematic Planning' }
  ],
  leadershipStyle: {
    title: 'Empowering Investor',
    description: 'Giving-oriented leaders lead through strategic investment in people and projects, empowering others to succeed.',
    characteristics: ['Resource Development', 'Strategic Investment', 'People Empowerment', 'Multiplication Thinking', 'Generous Vision']
  },
  interactions: [
    'Show them how their investments are making a difference and multiplying.',
    'Include them in decisions about resource allocation and strategic planning.',
    'Give them opportunities to mentor others in wise stewardship and generosity.',
    'Respect their need to evaluate the potential impact before making investments.'
  ],
  combinations: [
    {
      title: 'Host-Catalyst (The Revolutionary Investor)',
      description: 'This combination creates individuals who fund transformation and breakthrough solutions. They don\'t just give to maintain the status quo; they strategically invest in innovative approaches that can revolutionize systems and create lasting change.'
    },
    {
      title: 'Host-Servant (The Practical Steward)',
      description: 'This blend produces people who combine wise resource management with hands-on service. They don\'t just give money; they work alongside their investments, ensuring that resources are used effectively through their own diligent involvement.'
    },
    {
      title: 'Host-Erudite (The Knowledge Investor)',
      description: 'This combination creates individuals who invest strategically in education and learning. They understand that knowledge is one of the most valuable resources and fund educational opportunities that will multiply wisdom and understanding in others.'
    },
    {
      title: 'Host-Enthusiast (The Relational Investor)',
      description: 'This blend combines strategic giving with relational building. They don\'t just provide resources; they invest in relationships and create environments where people feel both financially empowered and relationally supported to succeed.'
    },
    {
      title: 'Host-Lover (The Compassionate Giver)',
      description: 'This combination produces individuals who give with exceptional tenderness and emotional intelligence. They provide not just financial support but emotional healing, ensuring that their generosity ministers to both practical and emotional needs.'
    },
    {
      title: 'Host-Strategist (The Systematic Multiplier)',
      description: 'This blend creates visionary philanthropists who combine generous giving with long-term strategic planning. They build systems and institutions that will continue providing resources and opportunities long after their initial investment.'
    }
  ],
  commission: 'Luke 6:38: "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap."'
}

export default function HostPage() {
  return <GiftLayout gift={giftData} />
}
