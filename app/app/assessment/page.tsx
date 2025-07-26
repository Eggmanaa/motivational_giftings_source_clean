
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
              This comprehensive assessment provides a nuanced picture of your unique motivational design, 
              a grace-gift from the Father (Romans 12:6-8). By answering questions about tendencies, priorities, 
              and actions, you'll receive an accurate profile of your God-given motivational personality gifts.
            </p>
            
            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-8">
              <h3 className="text-lg font-bold text-amber-900 mb-3">Assessment Structure:</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>Section 1:</strong> 49 Core Profile questions (rate on 1-5 scale)
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>Section 2:</strong> 21 Priority questions (choose A or B)
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800">
                    <strong>Section 3:</strong> 4 Scenario questions (select most/least likely actions)
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Assessment Options:</h3>
              <p className="text-blue-800 text-left mb-4">
                Choose who you're taking this assessment for:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <Link href="/assessment/section/1?for=self" className="block">
                  <div className="bg-white border-2 border-blue-200 rounded-lg p-6 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
                    <h4 className="font-bold text-blue-900 mb-2">For Yourself</h4>
                    <p className="text-blue-700 text-sm">
                      Take the assessment to discover your own motivational gifts and personality design.
                    </p>
                  </div>
                </Link>
                <Link href="/assessment/section/1?for=other" className="block">
                  <div className="bg-white border-2 border-blue-200 rounded-lg p-6 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
                    <h4 className="font-bold text-blue-900 mb-2">For Another Person</h4>
                    <p className="text-blue-700 text-sm">
                      Take the assessment on behalf of someone else to understand their motivational gifts.
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">
                Estimated time: 30-45 minutes
              </p>
              <p className="text-xs text-gray-500 mb-6">
                Please answer all questions thoughtfully and honestly to receive the most accurate reflection of your unique design.
              </p>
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
