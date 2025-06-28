
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Volume2, MessageCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function UnderstandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-8">
            <div className="relative w-16 h-16 page-logo-enhancement">
              <Image
                src="/The 7 Gifts of the Father Transparent Background.png"
                alt="The 7 Gifts of the Father"
                fill
                className="object-contain"
                sizes="64px"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Understanding Your Motivational Profile
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            You are not just a single gifting. Each of us carries varying intensity levels of all seven 
            motivational languages, creating a unique blend that forms our overall personality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <Volume2 className="h-12 w-12 text-indigo-600 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Sound Equalizer Concept
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Think of it like a sound equalizer with seven sliders—some set high, others moderate, 
              and some lower. This combination creates your distinctive motivational fingerprint.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Any gift that you have a very high or high intensity level in, as well as the gifts you 
              have low or very low in, significantly affects how you will show up in the world and 
              relate with others.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-xl p-8 shadow-lg"
          >
            <MessageCircle className="h-12 w-12 text-indigo-600 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Core Framework Dynamic
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Each gift carries a core question that must be answered for that person to feel truly 
              understood and valued. When we communicate with others, we unconsciously seek to have 
              our highest-intensity core questions answered.
            </p>
            <p className="text-gray-700 leading-relaxed">
              When these questions remain unanswered, relational strain occurs—not because of bad 
              intentions, but because of unmet motivational needs.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-xl p-8 shadow-lg mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            To Grow in Love and Deepen Relationships
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Answer the Core Question</h3>
              <p className="text-gray-700">Answer the Core Question they are always asking.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Provide the Core Energizer</h3>
              <p className="text-gray-700">Provide the Core Energizer that uniquely fuels their spirit.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Champion the Core Drive</h3>
              <p className="text-gray-700">Champion the Core Drive that motivates their best contributions.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white mb-16"
        >
          <h2 className="text-2xl font-bold mb-4">The Communication Default</h2>
          <p className="text-indigo-100 leading-relaxed mb-6">
            In our interactions with others, we often unconsciously default to communicating through 
            the motivational gift that represents the highest collective intensity between us and the 
            other person.
          </p>
          <p className="text-indigo-100 leading-relaxed">
            For example, if you're high in Teaching and speaking with someone high in Mercy, you might 
            find yourselves naturally gravitating toward the gift you both share at moderate levels—perhaps 
            Service or Encouragement.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Explore the 7 Gifts?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Now that you understand how the gifts work together, dive deep into each of the seven 
            motivational giftings to discover your unique profile.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalyst">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                Start with The Catalyst
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3">
                Back to Overview
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
