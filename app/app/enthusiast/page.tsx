
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { Magnet } from 'lucide-react'

const giftData = {
  name: 'The Enthusiast',
  subtitle: 'The Gift of Encouragement',
  nextGift: { name: 'The Host', path: '/host' },
  prevGift: { name: 'The Erudite', path: '/erudite' },
  colors: {
    primary: 'bg-rose-500',
    secondary: 'bg-rose-50',
    text: 'text-rose-900',
    accent: 'bg-rose-100',
    gradient: 'from-rose-400 to-rose-600'
  },
  metaphor: {
    title: 'The Magnet',
    description: 'The magnet represents the Enthusiast\'s natural ability to attract people and draw out their best qualities through positive energy. The color Rose Gold symbolizes their unique blend of warmth and value. Like a magnet that creates an invisible force field, they generate an atmosphere that naturally pulls people toward their highest potential, influencing through inspiration and attraction.',
    icon: Magnet
  },
  profileSummary: 'Those with the Gift of Encouragement operate under a divine mandate to champion the potential in others. They are natural bridge-builders who see possibilities where others see problems, using their relational gifts to inspire hope, foster connection, and empower others to grow into their best selves. Their love is an uplifting force that helps people flourish.',
  foundationalVerses: [
    'Romans 12:8: "The one who encourages, in his encouragement."',
    '1 Thessalonians 5:11: "Therefore encourage one another and build each other up, just as in fact you are doing."'
  ],
  descriptiveWords: ['Enthusiastic', 'Rallying', 'Expressive', 'Affirming', 'Motivational', 'Interpersonal'],
  coreFramework: {
    question: 'Are we building a bond?',
    questionDescription: 'The Enthusiast constantly assesses the quality of relational connection, believing that authentic connection is the foundation for all positive growth.',
    energizer: 'Heartfelt Connection & Shared Joy',
    energizerDescription: 'They are energized by moments of authentic connection—shared laughter, meaningful conversation, and mutual celebration.',
    drive: 'To Rally',
    driveDescription: 'They are driven by an innate ability to rally people together around a shared purpose or possibility, turning individual potential into group momentum.'
  },
  strengths: [
    {
      title: 'Infectious Optimism',
      description: 'They possess a genuine optimism that is a powerful force for inspiring hope in others.'
    },
    {
      title: 'Relational Intuition',
      description: 'They have an intuitive grasp of interpersonal dynamics, allowing them to build bridges and create an atmosphere of belonging.'
    },
    {
      title: 'Gift of Affirmation',
      description: 'They excel at seeing and calling out the best in others, helping people see their own value and build confidence.'
    },
    {
      title: 'Motivational Communication',
      description: 'They are gifted communicators who can articulate a vision in a compelling and inspiring way, igniting excitement for a shared goal.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Avoid Conflict',
      description: 'Their desire to maintain a positive atmosphere can lead them to avoid difficult but necessary conversations.'
    },
    {
      title: 'Vulnerability to a "Superstar" Persona',
      description: 'They can present an overly polished version of themselves, which prevents others from relating to them authentically.'
    },
    {
      title: 'Prone to People-Pleasing',
      description: 'Their focus on keeping relationships positive can cause them to lose authenticity or fail to maintain healthy boundaries.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Positive Harmony vs. Raw Truth' },
    { gift: 'Servant of All', conflict: 'Relational Focus vs. Practical Tasks' },
    { gift: 'Lover', conflict: 'Uplifting Cheer vs. Deep Empathy' },
    { gift: 'Strategist', conflict: 'Spontaneous Connection vs. The Fixed Agenda' },
    { gift: 'Erudite', conflict: 'Enthusiastic Expression vs. Quiet Contemplation' },
    { gift: 'Host', conflict: 'Inspirational Ideas vs. Resource Realities' }
  ],
  leadershipStyle: {
    title: 'Inspirational Motivator',
    description: 'Enthusiast leaders lead through inspiration and empowerment.',
    characteristics: ['Vision Casting', 'Strength-Based Development', 'Positive Culture Creation', 'Recognition and Celebration', 'Coaching and Mentoring', 'Empowerment']
  },
  interactions: [
    'Verbally affirm their impact and express genuine appreciation.',
    'Be open to connection; share your own hopes and ideas with them.',
    'Celebrate successes with them, both big and small.',
    'Don\'t be overly cynical or dismissive of their optimism.'
  ],
  combinations: [
    {
      title: 'Enthusiast-Catalyst (The Rallying Reformer)',
      description: 'This individual blends the Catalyst\'s disruptive truth with the Enthusiast\'s infectious optimism. They have a unique ability to call out what\'s wrong while simultaneously painting a compelling, hopeful picture of the future that rallies people to the cause with passion.'
    },
    {
      title: 'Enthusiast-Servant (The Joyful Worker)',
      description: 'This individual brings a contagious, positive energy to the work of service. They understand that how the work gets done (with joy, connection, and encouragement) is just as important as the work itself, and they excel at building team morale.'
    },
    {
      title: 'Enthusiast-Host (The Generous Celebrant)',
      description: 'This person loves to use their resources to create joyful and connecting experiences. Their gift of giving is expressed through hosting incredible parties, planning memorable group trips, and celebrating others in lavish, hospitable ways that build community.'
    }
  ],
  commission: 'Hebrews 10:24-25 - "And let us consider how we may spur one another on toward love and good deeds, not giving up meeting together, as some are in the habit of doing, but encouraging one another—and all the more as you see the Day approaching."'
}

export default function EnthusiastPage() {
  return <GiftLayout gift={giftData} />
}
