
'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Lover',
  subtitle: 'The Gift of Mercy',
  nextGift: { name: 'The Catalyst', path: '/catalyst' },
  prevGift: { name: 'The Strategist', path: '/strategist' },
  logoPath: '/The Lover The Gift of Mercy Logo.png',
  colors: {
    primary: 'bg-[#d0aee7]',
    secondary: 'bg-[#5a488f]',
    accent: 'bg-[#746183]',
    light: 'bg-purple-50',
    text: 'text-[#5a488f]',
    gradient: 'from-[#d0aee7] to-[#5a488f]'
  },
  metaphor: {
    title: 'The Heart',
    description: 'The heart represents the center of emotional life and the source of compassion. Like the physical heart that pumps life-giving blood throughout the body, those with the gift of mercy circulate healing, love, and emotional restoration wherever they go, bringing life to wounded souls.',
    icon: Heart
  },
  profileSummary: 'The Lover carries a divine heart that beats with compassion for the suffering and wounded, bringing healing presence wherever they go. They are emotional healers who have an extraordinary sensitivity to pain and an intuitive ability to bring comfort, restoration, and hope to hurting hearts.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to show mercy, do it cheerfully."',
    'Matthew 5:7 - "Blessed are the merciful, for they will be shown mercy."'
  ],
  descriptiveWords: ['Empathetic', 'Accepting', 'Nurturing', 'Rescuing', 'Gentle', 'Patient'],
  coreFramework: {
    question: 'Is this a safe place for the heart?',
    questionDescription: 'The Lover instinctively evaluates whether environments and relationships provide emotional safety and healing. They are constantly attuned to the emotional atmosphere and work to create spaces where wounded hearts can find refuge.',
    energizer: 'Emotional Safety',
    energizerDescription: 'Lovers are energized by opportunities to provide comfort and healing to those who are hurting. They thrive in environments where compassion is valued and where they can minister to emotional and spiritual needs.',
    drive: 'Compassionate Healing',
    driveDescription: 'They are compelled to bring comfort, healing, and emotional restoration to those who are suffering, finding deep fulfillment in creating safe spaces where wounded hearts can experience love and begin to heal.'
  },
  strengths: [
    {
      title: 'Emotional Intelligence',
      description: 'They have an intuitive ability to read emotional needs and respond with exactly the kind of compassion and support that brings healing and comfort.'
    },
    {
      title: 'Non-judgmental Acceptance',
      description: 'They create safe spaces where people can be vulnerable without fear of condemnation, offering unconditional love and acceptance regardless of circumstances.'
    },
    {
      title: 'Healing Presence',
      description: 'Their very presence brings comfort and peace to those who are suffering, often ministering healing simply through their compassionate attention and genuine care.'
    },
    {
      title: 'Patient Companionship',
      description: 'They are willing to walk alongside people through long, difficult seasons, providing consistent support and encouragement without trying to rush the healing process.'
    }
  ],
  challenges: [
    {
      title: 'Emotional Overwhelm',
      description: 'Their sensitivity to others\' pain can sometimes lead to emotional exhaustion, taking on more hurt than they can healthily process or carry.'
    },
    {
      title: 'Enabling Unhealthy Patterns',
      description: 'Their desire to show mercy can sometimes prevent them from setting necessary boundaries or allowing others to experience the consequences that lead to growth.'
    },
    {
      title: 'Avoiding Conflict',
      description: 'Their focus on emotional safety can lead them to avoid necessary confrontations or difficult conversations that could ultimately bring healing and restoration.'
    }
  ],
  contentions: [
    { gift: 'Catalyst', conflict: 'Emotional Safety vs. Necessary Disruption' },
    { gift: 'Servant', conflict: 'Mercy vs. Justice' },
    { gift: 'Erudite', conflict: 'Emotional Sensitivity vs. Logical Precision' },
    { gift: 'Enthusiast', conflict: 'Individual Protection vs. Group Harmony' },
    { gift: 'Host', conflict: 'Compassionate Response vs. Strategic Giving' },
    { gift: 'Strategist', conflict: 'Individual Care vs. Systematic Progress' }
  ],
  leadershipStyle: {
    title: 'Shepherd Leadership',
    description: 'Mercy-oriented leaders lead through compassion and the creation of emotionally safe environments where people can heal and grow.',
    characteristics: ['Emotional Safety', 'Compassionate Care', 'Healing Ministry', 'Patient Guidance', 'Restorative Justice']
  },
  interactions: [
    'Create opportunities for them to minister to those who are hurting or in need.',
    'Respect their need for emotional processing and don\'t rush them through difficult decisions.',
    'Help them develop healthy boundaries to prevent emotional overwhelm and burnout.',
    'Value their insights about emotional dynamics and include them in decisions that affect people\'s well-being.'
  ],
  combinations: [
    {
      title: 'Lover-Catalyst (The Healing Revolutionary)',
      description: 'This combination creates individuals who challenge systems from a place of deep compassion for those being hurt by broken structures. They fight for change not from anger but from love, ensuring that transformation prioritizes human dignity and emotional healing.'
    },
    {
      title: 'Lover-Servant (The Tender Helper)',
      description: 'This blend produces people who serve with exceptional emotional intelligence and compassion. They don\'t just meet practical needs; they do so with deep sensitivity to emotional needs, ensuring that their service also ministers to the heart and soul.'
    },
    {
      title: 'Lover-Erudite (The Compassionate Scholar)',
      description: 'This combination creates individuals who pursue knowledge with deep empathy for how it affects people. They research and teach not just for understanding but to help heal and restore, ensuring that their learning serves emotional and spiritual needs.'
    },
    {
      title: 'Lover-Enthusiast (The Healing Encourager)',
      description: 'This blend creates individuals who bring both deep emotional healing and inspiring encouragement. They don\'t just cheer people on; they create safe spaces where wounded hearts can heal while being affirmed and supported toward wholeness.'
    },
    {
      title: 'Lover-Host (The Compassionate Steward)',
      description: 'This combination produces individuals who give resources with exceptional emotional intelligence and empathy. They provide not just financial or material support but emotional healing, ensuring that their generosity ministers to both practical and emotional needs.'
    },
    {
      title: 'Lover-Strategist (The Compassionate Visionary)',
      description: 'This blend creates leaders who build systems and organizations with deep care for individual needs and emotional well-being. They ensure that strategic planning includes attention to how changes affect people and prioritize creating emotionally safe environments.'
    }
  ],
  commission: 'Isaiah 61:1: "The Spirit of the Sovereign Lord is on me, because the Lord has anointed me to proclaim good news to the poor. He has sent me to bind up the brokenhearted."'
}

export default function LoverPage() {
  return <GiftLayout gift={giftData} />
}
