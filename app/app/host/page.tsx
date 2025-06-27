
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { Building2 } from 'lucide-react'

const giftData = {
  name: 'The Host',
  subtitle: 'The Gift of Giving',
  nextGift: { name: 'The Strategist', path: '/strategist' },
  prevGift: { name: 'The Enthusiast', path: '/enthusiast' },
  colors: {
    primary: 'bg-green-600',
    secondary: 'bg-green-50',
    text: 'text-green-900',
    accent: 'bg-green-100',
    gradient: 'from-green-600 to-green-800'
  },
  metaphor: {
    title: 'The Silo',
    description: 'The silo represents the Host\'s ability to store, preserve, and strategically distribute resources for maximum impact. The color Emerald Green symbolizes flourishing abundance and wise stewardship. Like a grain silo that collects the harvest in abundant seasons to provide sustenance in lean times, the Host accumulates resources not for hoarding, but for strategic distribution.',
    icon: Building2
  },
  profileSummary: 'Those blessed with the Gift of Giving understand that all resources are entrusted to them for the benefit of others. This is not merely generosity but a sacred calling to steward, multiply, and strategically share resources to empower people. They are natural wealth creators who find deep fulfillment in investing in others\' success, often through creating beautiful and abundant experiences where people feel seen and cherished.',
  foundationalVerses: [
    'Romans 12:8: "The one who gives, with generosity."',
    'Luke 6:38: "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap. For with the measure you use, it will be measured to you."'
  ],
  descriptiveWords: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant'],
  coreFramework: {
    question: 'How are we stewarding our resources?',
    questionDescription: 'The Host constantly evaluates how they and others are managing what they\'ve been entrusted with, assessing whether resources are being used wisely and strategically.',
    energizer: 'Fruitful Impact & Expressed Gratitude',
    energizerDescription: 'Hosts are energized when they see their resources making a real, tangible difference in others\' lives and when their thoughtful giving is met with genuine gratitude.',
    drive: 'To Steward & Multiply',
    driveDescription: 'They are driven to create, manage, and multiply resources so they can give more generously and effectively, and to help others become good stewards as well.'
  },
  strengths: [
    {
      title: 'Strategic Foresight',
      description: 'They possess a unique ability to see opportunities and make wise, prudent investments that produce long-term, fruitful results.'
    },
    {
      title: 'Resource Multiplication',
      description: 'They are gifted not just at managing resources, but at multiplying them, turning small investments into abundant returns.'
    },
    {
      title: 'Empowering Generosity',
      description: 'Their giving is strategic and aimed at empowering others, building capacity and fostering success.'
    },
    {
      title: 'Intentional Hospitality',
      description: 'They view hospitality as a key strategic investment, excelling at creating welcoming experiences that make others feel deeply valued.'
    }
  ],
  challenges: [
    {
      title: 'Controlling Generosity',
      description: 'They can attach conditions or expectations to their giving, creating pressure or manipulation. They must learn to give with pure motives, trusting others to use the resources wisely.'
    },
    {
      title: 'Micromanaging Investments',
      description: 'They can become overly involved in directing how their gifts are used rather than trusting others\' judgment. True generosity sometimes means releasing control.'
    },
    {
      title: 'Anxiety Over Others\' Stewardship',
      description: 'They may become worried or frustrated when they see others failing to manage their own resources effectively.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Wise Stewardship vs. Bold Risk' },
    { gift: 'Servant of All', conflict: 'Lavish Provision vs. Equitable Contribution' },
    { gift: 'Enthusiast', conflict: 'Resource Realities vs. Inspirational Ideas' },
    { gift: 'Lover', conflict: 'Collective Stewardship vs. Individual Care' },
    { gift: 'Strategist', conflict: 'Financial Prudence vs. Visionary Spending' },
    { gift: 'Erudite', conflict: 'Practical Investment vs. Theoretical Exploration' }
  ],
  leadershipStyle: {
    title: 'The Steward Leader',
    description: 'Host leaders lead through resource provision and strategic investment.',
    characteristics: ['Resource Provision', 'Strategic Investment', 'Opportunity Creation', 'Welcoming Culture', 'Empowerment Focus', 'Stewardship Modeling']
  },
  interactions: [
    'Express genuine gratitude for their generosity, acknowledging the thought behind it.',
    'Demonstrate that you are a good steward of what you have been given.',
    'When asking for resources, present a clear, thoughtful plan.',
    'Build a relationship with them that is not based on what they can provide for you.'
  ],
  combinations: [
    {
      title: 'Host-Catalyst (The Resourced Revolutionary)',
      description: 'This person has both the bold, world-changing ideas and the practical wisdom to fund them. They are adept at creating and stewarding resources not for comfort, but to finance the very revolutions and renewal movements they are called to lead.'
    },
    {
      title: 'Host-Servant (The Faithful Steward)',
      description: 'A powerful combination of diligence and generosity. They work hard to manage and multiply resources (Host) so that they can more effectively meet the practical, hands-on needs they see all around them (Servant).'
    },
    {
      title: 'Host-Strategist (The Kingdom Builder)',
      description: 'This powerful pairing combines the Host\'s ability to generate and steward resources with the Strategist\'s ability to create a long-range vision. They don\'t just fund projects; they build enduring institutions, businesses, and ministries.'
    }
  ],
  commission: '2 Corinthians 9:7-8: "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver. And God is able to make all grace abound to you, so that in all things at all times, having all that you need, you will abound in every good work."'
}

export default function HostPage() {
  return <GiftLayout gift={giftData} />
}
