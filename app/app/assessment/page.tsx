
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AssessmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex justify-center mb-8">
            <div className="relative w-20 h-20 page-logo-enhancement">
              <Image
                src="/The 7 Gifts of the Father Transparent Background.png"
                alt="The 7 Gifts of the Father"
                fill
                className="object-contain"
                sizes="80px"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            The 7 Motivational Giftings
            <span className="block text-amber-600">Assessment Tool</span>
          </h1>
          
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Discover Your Divine Design</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              This assessment will help you understand your personality-based motivational drives, 
              as described in Romans 12:6-8. Through 14 carefully crafted questions, you'll discover 
              how God the Father has uniquely wired you to serve in His kingdom.
            </p>
            
            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-8">
              <h3 className="text-lg font-bold text-amber-900 mb-3">How It Works:</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>14 Questions:</strong> Each question presents seven options that correspond to the seven motivational gifts.
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>Ranking System:</strong> Rank each set of options from 1 (most like you) to 7 (least like you).
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>Personalized Results:</strong> Receive your intensity levels for each of the seven gifts with detailed explanations.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Instructions:</h3>
              <p className="text-blue-800 text-left">
                For each question, you will rank seven options from 1 to 7. Use each number only once per question. 
                Choose based on your <em>natural tendencies</em> and <em>instinctive responses</em>, not what you think 
                you should do or what others expect. There are no right or wrong answers—only honest self-reflection.
              </p>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 mb-6">
                Estimated time: 10-15 minutes
              </p>
              
              <Link href="/assessment/question/1">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Start Assessment
                </Button>
              </Link>
            </div>
          </div>

          <div className="text-center text-gray-600">
            <p className="text-lg italic">
              "For by the grace given me I say to every one of you: Do not think of yourself more highly than you ought, 
              but rather think of yourself with sober judgment, in accordance with the{' '}
              <span className="font-semibold text-amber-700">faith God has distributed</span> to each of you."
            </p>
            <p className="text-sm mt-2 font-medium">Romans 12:3</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
