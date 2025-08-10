
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const gifts = [
  {
    name: 'The Catalyst',
    subtitle: 'The Gift of Prophecy',
    path: '/catalyst',
    color: 'from-red-600 to-red-800',
    bgColor: 'bg-red-50',
    textColor: 'text-red-900',
    metaphor: 'The Volcano',
    logoPath: '/The Catalyst The Gift of Prophecy Logo.png',
    coreQuestion: 'What is the truth that will unlock transformation here?',
    coreEnergizer: 'Willingness to Confront Reality',
    coreDrive: 'Transformation',
    description: 'A visionary and pioneering force, driven by a need for truth and a passion for revolutionary transformation.',
    words: ['Innovative', 'Challenger', 'Assured', 'Discerning', 'Go-getting', 'Adventurous']
  },
  {
    name: 'The Servant of All',
    subtitle: 'The Gift of Service',
    path: '/servant',
    color: 'from-yellow-500 to-yellow-700',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-900',
    metaphor: 'The Harvester',
    logoPath: '/The Servant of All The Gift of Service Logo.png',
    coreQuestion: 'What needs to be done, and who is doing it?',
    coreEnergizer: 'Diligent Work Ethic',
    coreDrive: 'Practical Service',
    description: 'Possess a divine compulsion to meet practical needs through tangible action and faithful work.',
    words: ['Industrious', 'Hands-on', 'Consistent', 'Meticulous', 'Supportive', 'Conscientious']
  },
  {
    name: 'The Erudite',
    subtitle: 'The Gift of Teaching',
    path: '/erudite',
    color: 'from-orange-800 to-yellow-700',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-900',
    metaphor: 'The Ancient Oak',
    logoPath: '/The Erudite The Gift of the Teacher Logo.png',
    coreQuestion: 'Is this subject worthy of my intellectual energy?',
    coreEnergizer: 'Pursuit of Deep Understanding',
    coreDrive: 'Knowledge and Truth',
    description: 'Carry a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity.',
    words: ['Analytical', 'Thorough', 'Patient', 'Precise', 'Knowledgeable', 'Insightful']
  },
  {
    name: 'The Enthusiast',
    subtitle: 'The Gift of Encouragement',
    path: '/enthusiast',
    color: 'from-rose-400 to-rose-600',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-900',
    metaphor: 'The Magnet',
    logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
    coreQuestion: 'Are we building a bond?',
    coreEnergizer: 'Positive Connection',
    coreDrive: 'Relational Unity',
    description: 'Operate under a divine mandate to champion the potential in others and foster meaningful connections.',
    words: ['Enthusiastic', 'Rallying', 'Expressive', 'Affirming', 'Motivational', 'Interpersonal']
  },
  {
    name: 'The Host',
    subtitle: 'The Gift of Giving',
    path: '/host',
    color: 'from-green-600 to-green-800',
    bgColor: 'bg-green-50',
    textColor: 'text-green-900',
    metaphor: 'The Silo',
    logoPath: '/The Host The Gift of Giving Logo.png',
    coreQuestion: 'How are we stewarding our resources?',
    coreEnergizer: 'Strategic Generosity',
    coreDrive: 'Resource Multiplication',
    description: 'Understand that all resources are entrusted to them for the benefit of others through strategic stewardship.',
    words: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant']
  },
  {
    name: 'The Strategist',
    subtitle: 'The Gift of Leadership',
    path: '/strategist',
    color: 'from-gray-500 to-gray-700',
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-900',
    metaphor: 'The Ship\'s Helm',
    logoPath: '/The Strategist The Gift of Leadership Logo.png',
    coreQuestion: 'Where are we going, and what is the best way to get there?',
    coreEnergizer: 'Vision Clarity',
    coreDrive: 'Strategic Direction',
    description: 'Carry a divine capacity to see future possibilities and architect the systems required to make them reality.',
    words: ['Decisive', 'Goal-oriented', 'Authoritative', 'Systematic', 'Developmental', 'Architectural']
  },
  {
    name: 'The Lover',
    subtitle: 'The Gift of Mercy',
    path: '/lover',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-900',
    metaphor: 'The Heart',
    logoPath: '/The Lover The Gift of Mercy Logo.png',
    coreQuestion: 'Is this a safe place for the heart?',
    coreEnergizer: 'Emotional Safety',
    coreDrive: 'Compassionate Healing',
    description: 'Carry a divine heart that beats with compassion for the suffering and wounded, bringing healing presence.',
    words: ['Empathetic', 'Accepting', 'Nurturing', 'Rescuing', 'Gentle', 'Patient']
  }
]

export function GiftsGrid() {
  return (
    <section id="gifts" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            The 7 Motivational Giftings
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each gift represents a unique motivational framework wired into your personality by the Father. 
            Discover how these divine designs shape your relationships, decisions, and calling.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gifts.map((gift, index) => (
            <motion.div
              key={gift.path}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={gift.path} className="group block h-full">
                <div className={`${gift.bgColor} rounded-lg p-8 h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105`}>
                  {/* Gift Logo */}
                  <div className="flex justify-center mb-6">
                    <div className="relative w-24 h-24 gift-logo-shadow">
                      <Image
                        src={gift.logoPath}
                        alt={`${gift.name} logo`}
                        fill
                        className="object-contain"
                        sizes="96px"
                      />
                    </div>
                  </div>
                  
                  <div className={`bg-gradient-to-r ${gift.color} text-white px-4 py-2 rounded-full text-sm font-medium inline-block mb-4`}>
                    {gift.metaphor}
                  </div>
                  
                  <h3 className={`text-2xl font-bold ${gift.textColor} mb-2`}>
                    {gift.name}
                  </h3>
                  
                  <p className={`text-lg font-medium ${gift.textColor} opacity-80 mb-4`}>
                    {gift.subtitle}
                  </p>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {gift.description}
                  </p>

                  <div className="mb-4">
                    <p className={`text-sm font-medium ${gift.textColor} mb-2`}>Core Question:</p>
                    <p className="text-sm italic text-gray-600">"{gift.coreQuestion}"</p>
                  </div>

                  <div className="mb-4">
                    <p className={`text-sm font-medium ${gift.textColor} mb-2`}>Core Energizer:</p>
                    <p className="text-sm text-gray-600">{gift.coreEnergizer}</p>
                  </div>

                  <div className="mb-6">
                    <p className={`text-sm font-medium ${gift.textColor} mb-2`}>Core Drive:</p>
                    <p className="text-sm text-gray-600">{gift.coreDrive}</p>
                  </div>

                  <div className="mb-6">
                    <p className={`text-sm font-medium ${gift.textColor} mb-2`}>Key Characteristics:</p>
                    <div className="flex flex-wrap gap-2">
                      {gift.words.slice(0, 3).map((word) => (
                        <span key={word} className="text-xs bg-white px-2 py-1 rounded text-gray-700">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`flex items-center ${gift.textColor} font-medium group-hover:translate-x-1 transition-transform duration-200`}>
                    <span>Explore this gift</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
