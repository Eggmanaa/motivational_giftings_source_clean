

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Heart, Shield, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Lover',
  subtitle: 'The Gift of Mercy',
  nextGift: { name: 'The Catalyst', path: '/catalyst' },
  prevGift: { name: 'The Strategist', path: '/strategist' },
  logoPath: '/The Lover The Gift of Mercy Logo.png',
  colors: {
    primary: 'bg-purple-400',
    secondary: 'bg-purple-500',
    accent: 'bg-purple-600',
    light: 'bg-purple-50',
    text: 'text-purple-900',
    gradient: 'from-purple-400 to-purple-600'
  },
  metaphor: {
    title: 'The Heart',
    description: 'The heart represents the life-giving center of compassion and emotional healing. Like the physical heart that pumps life-sustaining blood throughout the body, those with the gift of mercy circulate love, empathy, and healing throughout their communities, bringing emotional health and restoration.',
    icon: Heart
  },
  profileSummary: 'The Lover carries a divine heart that beats with compassion for the suffering and wounded, bringing healing presence wherever pain exists. They are natural empaths and healers, driven by an overwhelming desire to comfort, protect, and restore those who are hurting.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to show mercy, do it cheerfully."',
    'Blessed are the merciful, for they will be shown mercy." - Matthew 5:7'
  ],
  descriptiveWords: ['Empathetic', 'Accepting', 'Nurturing', 'Rescuing', 'Gentle', 'Patient'],
  coreFramework: {
    question: 'Is this a safe place for the heart?',
    questionDescription: 'The Lover instinctively evaluates situations based on their emotional safety and the potential for healing or harm. They are naturally attuned to the emotional climate and the needs of hurting hearts.',
    energizer: 'Emotional Safety',
    energizerDescription: 'Lovers are energized by environments where people feel safe to be vulnerable and where emotional healing is valued. They thrive when they can provide comfort and see hearts restored.',
    drive: 'Compassionate Healing',
    driveDescription: 'They are compelled to bring comfort, healing, and emotional restoration to those who are suffering. Their greatest joy comes from seeing wounded hearts find peace and wholeness.'
  },
  strengths: [
    {
      title: 'Deep Empathy',
      description: 'They possess an extraordinary ability to understand and share in the emotions of others, creating profound connections and offering genuine comfort.'
    },
    {
      title: 'Healing Presence',
      description: 'They have a natural gift for creating safe emotional spaces where people can process pain and begin to heal from their wounds.'
    },
    {
      title: 'Unconditional Acceptance',
      description: 'They excel at offering love and acceptance without judgment, helping others feel valued and worthy regardless of their circumstances.'
    },
    {
      title: 'Protective Instincts',
      description: 'They are naturally driven to protect others from emotional harm and to intervene when they see injustice or cruelty.'
    }
  ],
  challenges: [
    {
      title: 'Emotional Overwhelm',
      description: 'Their deep empathy can lead them to absorb others\' pain to an unhealthy degree, resulting in emotional exhaustion and burnout.'
    },
    {
      title: 'Difficulty with Boundaries',
      description: 'Their desire to help everyone can make it challenging for them to set healthy limits and protect their own emotional well-being.'
    },
    {
      title: 'Avoidance of Necessary Confrontation',
      description: 'Their preference for harmony and emotional safety can lead them to avoid necessary but difficult conversations or decisions.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Brutal Honesty vs. Emotional Safety' },
    { gift: 'Servant', conflict: 'Practical Help vs. Emotional Support' },
    { gift: 'Erudite', conflict: 'Logic vs. Emotion' },
    { gift: 'Enthusiast', conflict: 'Optimism vs. Realistic Empathy' },
    { gift: 'Host', conflict: 'Strategic Giving vs. Compassionate Response' },
    { gift: 'Strategist', conflict: 'Strategic Efficiency vs. Individual Care' }
  ],
  leadershipStyle: {
    title: 'Compassionate Shepherd',
    description: 'Mercy-oriented leaders guide through empathy and emotional healing.',
    characteristics: ['Empathetic Leadership', 'Healing-Focused', 'Protective Care', 'Emotional Intelligence', 'Restorative Justice']
  },
  interactions: [
    'Create emotionally safe environments where they can be vulnerable without judgment.',
    'Appreciate their gift for understanding and comforting others in pain.',
    'Help them maintain healthy boundaries and avoid emotional overwhelm.',
    'Support them in learning to balance mercy with necessary accountability.'
  ],
  archetypes: [
    {
      name: 'The Compassionate Sage',
      description: 'This archetype combines merciful love with transformational vision and intellectual depth, bringing wisdom and change through truth delivered with deep compassion and scholarly understanding.'
    },
    {
      name: 'The Protective Visionary',
      description: 'Blending merciful compassion with prophetic insight and strategic thinking, this archetype leads transformation while carefully protecting and caring for the people affected by systematic change.'
    },
    {
      name: 'The Wise Shepherd',
      description: 'This archetype merges merciful love with scholarly understanding and strategic leadership, guiding others with both intellectual wisdom and caring, protective oversight rooted in deep compassion.'
    },
    {
      name: 'The Tender Provider',
      description: 'Combining merciful compassion with practical service and generous resource sharing, this archetype provides for others through both faithful work and loving, generous care for their deepest needs.'
    },
    {
      name: 'The Compassionate Agitator',
      description: 'This archetype blends merciful love with inspirational encouragement and transformational vision, bringing change through passionate advocacy tempered by deep compassion for people.'
    },
    {
      name: 'The Devoted Caretaker',
      description: 'Merging merciful love with inspirational encouragement and practical service, this archetype cares for others through both dedicated work and compassionate, encouraging support.'
    },
    {
      name: 'The Affectionate Counselor',
      description: 'This archetype combines merciful love with inspirational encouragement and intellectual depth, counseling others through both scholarly wisdom and deep emotional care and affection.'
    },
    {
      name: 'The Lavish Celebrant',
      description: 'Blending merciful love with inspirational encouragement and generous resource deployment, this archetype creates joyful celebrations that both encourage and provide loving, generous support.'
    },
    {
      name: 'The Encouraging Shepherd',
      description: 'This archetype merges merciful love with inspirational encouragement and strategic leadership, guiding others through both systematic planning and compassionate, motivational care.'
    },
    {
      name: 'The Compassionate Builder',
      description: 'Combining merciful love with transformational vision and practical service, this archetype builds new realities through both prophetic insight and deep care for human dignity and emotional well-being.'
    },
    {
      name: 'The Resourced Healer',
      description: 'This archetype blends merciful compassion with transformational vision and generous resource deployment, bringing healing change through both prophetic insight and loving, generous provision.'
    },
    {
      name: 'The Wise Caretaker',
      description: 'Merging merciful love with intellectual depth and practical service, this archetype cares for others through both scholarly understanding and loving, practical support based on deep wisdom.'
    },
    {
      name: 'The Benevolent Counselor',
      description: 'This archetype combines merciful love with scholarly understanding and generous resource sharing, counseling others through both intellectual wisdom and loving, generous support.'
    },
    {
      name: 'The Protective Architect',
      description: 'Blending merciful compassion with strategic vision and practical service, this archetype builds protective systems through both systematic planning and loving care for those being served.'
    },
    {
      name: 'The Benevolent Leader',
      description: 'This archetype merges merciful love with strategic vision and generous resource deployment, leading others through both systematic planning and loving, generous provision for their needs.'
    }
  ],
  commission: 'Luke 10:33-34: "But a Samaritan, as he traveled, came where the man was; and when he saw him, he took pity on him. He went to him and bandaged his wounds, pouring on oil and wine. Then he put the man on his own donkey, brought him to an inn and took care of him."'
}

export default function LoverPage() {
  return <GiftLayout gift={giftData} />
}

