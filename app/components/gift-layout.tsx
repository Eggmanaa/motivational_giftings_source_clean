
'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BookOpen, Users, Target, Lightbulb, AlertTriangle, Crown, MessageSquare, Puzzle, ChevronDown, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import Image from 'next/image'
import { useState } from 'react'

interface GiftData {
  name: string
  subtitle: string
  nextGift: { name: string; path: string }
  prevGift: { name: string; path: string }
  logoPath?: string
  colors: {
    primary: string
    secondary: string
    accent: string
    light: string
    text: string
    gradient: string
  }
  metaphor: {
    title: string
    description: string
    icon: any
  }
  profileSummary: string
  foundationalVerses: string[]
  descriptiveWords: string[]
  coreFramework: {
    question: string
    questionDescription: string
    energizer: string
    energizerDescription: string
    drive: string
    driveDescription: string
  }
  strengths: Array<{ title: string; description: string }>
  challenges: Array<{ title: string; description: string }>
  contentions: Array<{ gift: string; conflict: string; description?: string }>
  leadershipStyle: {
    title: string
    description: string
    characteristics: string[]
  }
  interactions: string[]
  archetypes: Array<{ name: string; description: string }>
  commission: string
}

interface GiftLayoutProps {
  gift: GiftData
}

function ArchetypeItem({ archetype, colors }: { archetype: { name: string; description: string }, colors: any }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="w-full">
        <div className={`${colors.accent} rounded-lg p-4 flex items-center justify-between hover:opacity-90 transition-opacity`}>
          <h4 className="text-lg font-bold text-white text-left">{archetype.name}</h4>
          {isOpen ? (
            <ChevronDown className="w-5 h-5 text-white" />
          ) : (
            <ChevronRight className="w-5 h-5 text-white" />
          )}
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="bg-gray-50 rounded-b-lg p-4 border-l-4 border-r-4 border-b-4 border-gray-200">
          <p className="text-gray-700 leading-relaxed">{archetype.description}</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function ContentionItem({ contention, colors }: { contention: { gift: string; conflict: string; description?: string }, colors: any }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="w-full">
        <div className={`${colors.accent} rounded-lg p-4 flex items-center justify-between hover:opacity-90 transition-opacity`}>
          <div className="text-left">
            <h4 className="font-bold text-white mb-1">{contention.gift}</h4>
            <p className="text-white/90 text-sm">{contention.conflict}</p>
          </div>
          {contention.description && (
            isOpen ? (
              <ChevronDown className="w-5 h-5 text-white flex-shrink-0 ml-2" />
            ) : (
              <ChevronRight className="w-5 h-5 text-white flex-shrink-0 ml-2" />
            )
          )}
        </div>
      </CollapsibleTrigger>
      {contention.description && (
        <CollapsibleContent>
          <div className="bg-gray-50 rounded-b-lg p-4 border-l-4 border-r-4 border-b-4 border-gray-200">
            <p className="text-gray-700 leading-relaxed">{contention.description}</p>
          </div>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}

export function GiftLayout({ gift }: GiftLayoutProps) {
  const MetaphorIcon = gift.metaphor.icon

  return (
    <div className={`min-h-screen ${gift.colors.light}`}>
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${gift.colors.gradient} text-white py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {gift.logoPath ? (
              <div className="flex justify-center mb-8">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
                  <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <Image
                      src={gift.logoPath}
                      alt={`${gift.name} logo`}
                      fill
                      className="object-contain drop-shadow-sm"
                      priority
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 w-fit mx-auto mb-8">
                <MetaphorIcon className="h-20 w-20 text-gray-700" />
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{gift.name}</h1>
            <p className="text-2xl md:text-3xl mb-8 text-white/90">{gift.subtitle}</p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-3xl mx-auto">
              <h2 className="text-xl font-bold mb-3">Core Metaphor: {gift.metaphor.title}</h2>
              <p className="text-white/90 leading-relaxed">{gift.metaphor.description}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Profile Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <Users className={`h-8 w-8 ${gift.colors.text} mr-3`} />
              <h2 className="text-3xl font-bold text-gray-900">Profile Summary</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">{gift.profileSummary}</p>
          </div>
        </motion.section>

        {/* Foundational Verses & Descriptive Words */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <BookOpen className={`h-6 w-6 ${gift.colors.text} mr-3`} />
              <h3 className="text-2xl font-bold text-gray-900">Foundational Verses</h3>
            </div>
            <div className="space-y-4">
              {gift.foundationalVerses.map((verse, index) => (
                <p key={index} className="text-gray-700 italic border-l-4 border-gray-300 pl-4">
                  {verse}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <Target className={`h-6 w-6 ${gift.colors.text} mr-3`} />
              <h3 className="text-2xl font-bold text-gray-900">Six Descriptive Words</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {gift.descriptiveWords.map((word, index) => (
                <div key={index} className={`${gift.colors.accent} rounded-lg p-3 text-center`}>
                  <span className="font-medium text-white">{word}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Core Motivational Framework */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Core Motivational Framework</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className={`${gift.colors.accent} rounded-lg p-6`}>
                <h3 className="text-xl font-bold text-white mb-3">Core Question</h3>
                <p className="font-medium text-white mb-3">"{gift.coreFramework.question}"</p>
                <p className="text-white/90 text-sm">{gift.coreFramework.questionDescription}</p>
              </div>
              
              <div className={`${gift.colors.accent} rounded-lg p-6`}>
                <h3 className="text-xl font-bold text-white mb-3">Core Energizer</h3>
                <p className="font-medium text-white mb-3">{gift.coreFramework.energizer}</p>
                <p className="text-white/90 text-sm">{gift.coreFramework.energizerDescription}</p>
              </div>
              
              <div className={`${gift.colors.accent} rounded-lg p-6`}>
                <h3 className="text-xl font-bold text-white mb-3">Core Drive</h3>
                <p className="font-medium text-white mb-3">{gift.coreFramework.drive}</p>
                <p className="text-white/90 text-sm">{gift.coreFramework.driveDescription}</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Strengths & Challenges */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <Lightbulb className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Core Strengths</h3>
            </div>
            <div className="space-y-4">
              {gift.strengths.map((strength, index) => (
                <div key={index} className="border-l-4 border-green-400 pl-4">
                  <h4 className="font-bold text-gray-900 mb-2">{strength.title}</h4>
                  <p className="text-gray-700 text-sm">{strength.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <AlertTriangle className="h-6 w-6 text-orange-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Core Challenges</h3>
            </div>
            <div className="space-y-4">
              {gift.challenges.map((challenge, index) => (
                <div key={index} className="border-l-4 border-orange-400 pl-4">
                  <h4 className="font-bold text-gray-900 mb-2">{challenge.title}</h4>
                  <p className="text-gray-700 text-sm">{challenge.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Points of Contention */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <Puzzle className={`h-6 w-6 ${gift.colors.text} mr-3`} />
              <h3 className="text-2xl font-bold text-gray-900">Points of Contention with Other Gifts</h3>
            </div>
            <p className="text-gray-600 mb-8">
              These are the core areas where this gift naturally comes into tension with other motivational gifts. 
              Click on each contention to see a detailed explanation of the underlying dynamics.
            </p>
            <div className="space-y-4">
              {gift.contentions.map((contention, index) => (
                <ContentionItem 
                  key={index} 
                  contention={contention} 
                  colors={gift.colors}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* Leadership Style & Interactions */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <Crown className={`h-6 w-6 ${gift.colors.text} mr-3`} />
              <h3 className="text-2xl font-bold text-gray-900">Leadership Style</h3>
            </div>
            <h4 className={`text-xl font-bold ${gift.colors.text} mb-3`}>{gift.leadershipStyle.title}</h4>
            <p className="text-gray-700 mb-4">{gift.leadershipStyle.description}</p>
            <div className="space-y-2">
              {gift.leadershipStyle.characteristics.map((char, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-2 h-2 ${gift.colors.primary} rounded-full mr-3`} />
                  <span className="text-gray-700">{char}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <div className="flex items-center mb-6">
              <MessageSquare className={`h-6 w-6 ${gift.colors.text} mr-3`} />
              <h3 className="text-2xl font-bold text-gray-900">How to Interact</h3>
            </div>
            <div className="space-y-3">
              {gift.interactions.map((interaction, index) => (
                <div key={index} className="flex items-start">
                  <div className={`w-2 h-2 ${gift.colors.primary} rounded-full mr-3 mt-2 flex-shrink-0`} />
                  <p className="text-gray-700 text-sm">{interaction}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Personality Archetypes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Personality Archetypes</h3>
            <p className="text-gray-600 mb-8">
              These are the 15 possible personality archetypes that include the {gift.name} gift. 
              Click on each archetype to see its full description.
            </p>
            <div className="space-y-4">
              {gift.archetypes.map((archetype, index) => (
                <ArchetypeItem 
                  key={index} 
                  archetype={archetype} 
                  colors={gift.colors}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* Commission */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className={`bg-gradient-to-r ${gift.colors.gradient} text-white rounded-xl p-8`}>
            <h3 className="text-2xl font-bold mb-4">The {gift.name.split(' ')[1]}'s Commission</h3>
            <p className="text-lg italic">{gift.commission}</p>
          </div>
        </motion.section>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <Link href={gift.prevGift.path}>
            <Button variant="outline" size="lg" className="flex items-center">
              <ArrowLeft className="mr-2 h-5 w-5" />
              {gift.prevGift.name}
            </Button>
          </Link>
          
          <Link href="/understanding">
            <Button size="lg" className={`${gift.colors.primary} hover:opacity-90 text-white`}>
              Understanding Your Profile
            </Button>
          </Link>
          
          <Link href={gift.nextGift.path}>
            <Button variant="outline" size="lg" className="flex items-center">
              {gift.nextGift.name}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
