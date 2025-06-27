
'use client'

import { GiftLayout } from '@/components/gift-layout'
import { Heart } from 'lucide-react'

const giftData = {
  name: 'The Lover',
  subtitle: 'The Gift of Mercy',
  nextGift: { name: 'The Catalyst', path: '/catalyst' },
  prevGift: { name: 'The Strategist', path: '/strategist' },
  colors: {
    primary: 'bg-purple-500',
    secondary: 'bg-purple-50',
    text: 'text-purple-900',
    accent: 'bg-purple-100',
    gradient: 'from-purple-400 to-purple-600'
  },
  metaphor: {
    title: 'The Heart',
    description: 'The heart represents the Lover\'s emotional center and their capacity for deep compassion. The color Soft Lavender symbolizes the gentle, soothing, and healing nature of mercy. Like the physical heart, those with the mercy gift pump emotional life and restoration throughout their communities. It symbolizes both their vulnerability and their strength to love unconditionally.',
    icon: Heart
  },
  profileSummary: 'Those blessed with the Gift of Mercy carry a divine heart that beats with compassion for the suffering and wounded. They are natural healers with a supernatural sensitivity to pain, compelled to bring comfort, restoration, and unconditional acceptance to those who are hurting. Their love is a gentle, healing presence that guides others back to wholeness and hope.',
  foundationalVerses: [
    'Romans 12:8: "The one who shows mercy, with cheerfulness."',
    '2 Corinthians 1:3-4: "Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort, who comforts us in all our troubles, so that we can comfort those in any trouble with the comfort we ourselves receive from God."'
  ],
  descriptiveWords: ['Empathetic', 'Accepting', 'Nurturing', 'Rescuing', 'Gentle', 'Patient'],
  coreFramework: {
    question: 'Is this a safe place for the heart?',
    questionDescription: 'The Lover constantly assesses the emotional climate of their surroundings, driven to create environments where hearts can be vulnerable without fear of judgment.',
    energizer: 'Emotional Safety & Unconditional Acceptance',
    energizerDescription: 'Lovers are energized by authentic, intimate relationships where they are loved and accepted for who they are, not just what they do. They thrive in environments of emotional honesty and gentle communication where they can offer and receive comfort freely.',
    drive: 'To Comfort, Rescue, and Shield',
    driveDescription: 'They are compelled to bring emotional comfort to those who are hurting, rescue those trapped in pain, and shield the vulnerable from further harm.'
  },
  strengths: [
    {
      title: 'Deep Empathy',
      description: 'They possess a profound ability to intuitively feel and share the emotional state of others, connecting with those in pain on a true heart level.'
    },
    {
      title: 'Healing Presence',
      description: 'Their gentle and patient nature creates an atmosphere of peace and safety, allowing wounded hearts the time and space needed to heal.'
    },
    {
      title: 'Unconditional Acceptance',
      description: 'They have a rare gift for embracing others without judgment, seeing past flaws and failures to the inherent value of the person.'
    },
    {
      title: 'Protective Instinct',
      description: 'They are fiercely protective of the vulnerable, naturally moving to shield those who are hurting from further emotional harm.'
    }
  ],
  challenges: [
    {
      title: 'Emotional Overwhelm',
      description: 'They can become so absorbed in others\' pain that they lose their own emotional stability.'
    },
    {
      title: 'Enabling Behavior',
      description: 'Their desire to comfort can sometimes prevent others from developing necessary resilience.'
    },
    {
      title: 'Conflict Avoidance',
      description: 'Their gentle nature can make them struggle with necessary confrontation, even when honesty is the most merciful path.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Emotional Safety vs. Brutal Honesty' },
    { gift: 'Servant of All', conflict: 'Emotional Presence vs. Tangible Help' },
    { gift: 'Enthusiast', conflict: 'Deep Empathy vs. Uplifting Cheer' },
    { gift: 'Strategist', conflict: 'People\'s Feelings vs. The Plan\'s Progress' },
    { gift: 'Erudite', conflict: 'Heart-Level Feeling vs. Head-Level Logic' },
    { gift: 'Host', conflict: 'Individual Care vs. Collective Stewardship' }
  ],
  leadershipStyle: {
    title: 'Compassionate Shepherd',
    description: 'Mercy leaders lead through care, understanding, and creating safe environments.',
    characteristics: ['Pastoral Care', 'Safe Environment Creation', 'Patient Development', 'Conflict Resolution', 'Supportive Presence']
  },
  interactions: [
    'Approach them with gentleness and emotional honesty.',
    'Create a safe space for them to share their own feelings.',
    'Validate their emotions before offering solutions.',
    'Never weaponize their sensitivity or take their compassion for granted.'
  ],
  combinations: [
    {
      title: 'Lover-Catalyst (The Compassionate Challenger)',
      description: 'This is a beautiful and often internally tense combination. They are driven to speak hard truths but are balanced by a deep, empathetic understanding of the pain that truth can cause, allowing them to challenge with profound love and mercy.'
    },
    {
      title: 'Lover-Servant (The Tender Caretaker)',
      description: 'This person expresses their deep compassion through tangible acts of service. They don\'t just feel for those in pain; they are compelled to do something about it, showing their love by cooking a meal, cleaning a house, or providing practical support to ease a burden.'
    },
    {
      title: 'Lover-Host (The Tender Benefactor)',
      description: 'This person\'s generosity is guided by deep compassion. They are not just philanthropic; they are moved by individual stories of pain and find joy in using their resources to bring comfort, healing, and restoration to hurting people.'
    }
  ],
  commission: 'Colossians 3:12: "Therefore, as God\'s chosen people, holy and dearly loved, clothe yourselves with compassion, kindness, humility, gentleness and patience."'
}

export default function LoverPage() {
  return <GiftLayout gift={giftData} />
}
