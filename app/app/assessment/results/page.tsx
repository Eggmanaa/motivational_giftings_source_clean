
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'
import { Trophy, ArrowRight, RotateCcw, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

// Answer key mapping from requirements
const answerKeyMapping = {
  1: { A: 'Strategist', B: 'Catalyst', C: 'Servant', D: 'Enthusiast', E: 'Erudite', F: 'Lover', G: 'Host' },
  2: { A: 'Strategist', B: 'Servant', C: 'Lover', D: 'Erudite', E: 'Catalyst', F: 'Enthusiast', G: 'Host' },
  3: { A: 'Servant', B: 'Erudite', C: 'Strategist', D: 'Host', E: 'Catalyst', F: 'Enthusiast', G: 'Lover' },
  4: { A: 'Strategist', B: 'Host', C: 'Erudite', D: 'Lover', E: 'Catalyst', F: 'Servant', G: 'Enthusiast' },
  5: { A: 'Strategist', B: 'Servant', C: 'Host', D: 'Catalyst', E: 'Enthusiast', F: 'Lover', G: 'Erudite' },
  6: { A: 'Servant', B: 'Lover', C: 'Erudite', D: 'Enthusiast', E: 'Host', F: 'Catalyst', G: 'Strategist' },
  7: { A: 'Strategist', B: 'Catalyst', C: 'Erudite', D: 'Lover', E: 'Enthusiast', F: 'Servant', G: 'Host' },
  8: { A: 'Servant', B: 'Strategist', C: 'Enthusiast', D: 'Catalyst', E: 'Erudite', F: 'Lover', G: 'Host' },
  9: { A: 'Servant', B: 'Erudite', C: 'Strategist', D: 'Catalyst', E: 'Host', F: 'Enthusiast', G: 'Lover' },
  10: { A: 'Strategist', B: 'Enthusiast', C: 'Erudite', D: 'Catalyst', E: 'Host', F: 'Servant', G: 'Lover' },
  11: { A: 'Servant', B: 'Erudite', C: 'Enthusiast', D: 'Strategist', E: 'Catalyst', F: 'Host', G: 'Lover' },
  12: { A: 'Strategist', B: 'Servant', C: 'Lover', D: 'Catalyst', E: 'Enthusiast', F: 'Host', G: 'Erudite' },
  13: { A: 'Catalyst', B: 'Servant', C: 'Enthusiast', D: 'Lover', E: 'Strategist', F: 'Erudite', G: 'Host' },
  14: { A: 'Catalyst', B: 'Servant', C: 'Enthusiast', D: 'Lover', E: 'Strategist', F: 'Erudite', G: 'Host' }
}

const giftDetails = {
  Catalyst: {
    name: 'The Catalyst',
    subtitle: 'The Gift of Prophecy',
    path: '/catalyst',
    color: '#dc2626',
    logoPath: '/The Catalyst The Gift of Prophecy Logo.png',
    description: 'A visionary and pioneering force, driven by a need for truth and a passion for revolutionary transformation.'
  },
  Servant: {
    name: 'The Servant of All',
    subtitle: 'The Gift of Service',
    path: '/servant',
    color: '#eab308',
    logoPath: '/The Servant of All The Gift of Service Logo.png',
    description: 'Possess a divine compulsion to meet practical needs through tangible action and faithful work.'
  },
  Erudite: {
    name: 'The Erudite',
    subtitle: 'The Gift of Teaching',
    path: '/erudite',
    color: '#ea580c',
    logoPath: '/The Erudite The Gift of the Teacher Logo.png',
    description: 'Carry a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity.'
  },
  Enthusiast: {
    name: 'The Enthusiast',
    subtitle: 'The Gift of Encouragement',
    path: '/enthusiast',
    color: '#f43f5e',
    logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
    description: 'Operate under a divine mandate to champion the potential in others and foster meaningful connections.'
  },
  Host: {
    name: 'The Host',
    subtitle: 'The Gift of Giving',
    path: '/host',
    color: '#16a34a',
    logoPath: '/The Host The Gift of Giving Logo.png',
    description: 'Understand that all resources are entrusted to them for the benefit of others through strategic stewardship.'
  },
  Strategist: {
    name: 'The Strategist',
    subtitle: 'The Gift of Leadership',
    path: '/strategist',
    color: '#6b7280',
    logoPath: '/The Strategist The Gift of Leadership Logo.png',
    description: 'Carry a divine capacity to see future possibilities and architect the systems required to make them reality.'
  },
  Lover: {
    name: 'The Lover',
    subtitle: 'The Gift of Mercy',
    path: '/lover',
    color: '#a855f7',
    logoPath: '/The Lover The Gift of Mercy Logo.png',
    description: 'Carry a divine heart that beats with compassion for the suffering and wounded, bringing healing presence.'
  }
}

interface AssessmentResults {
  [key: string]: {
    rawScore: number
    intensityLevel: number
    gift: typeof giftDetails[keyof typeof giftDetails]
  }
}

export default function ResultsPage() {
  const [results, setResults] = useState<AssessmentResults | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    calculateResults()
  }, [])

  const calculateResults = () => {
    try {
      const savedResponses = localStorage.getItem('assessmentResponses')
      if (!savedResponses) {
        setLoading(false)
        return
      }

      const responses = JSON.parse(savedResponses)
      
      // Check if all 14 questions are answered
      if (Object.keys(responses).length !== 14) {
        setLoading(false)
        return
      }

      // Initialize scores for each gift
      const rawScores: Record<string, number> = {
        Catalyst: 0,
        Servant: 0,
        Erudite: 0,
        Enthusiast: 0,
        Host: 0,
        Strategist: 0,
        Lover: 0
      }

      // Calculate raw scores using the answer key mapping
      Object.keys(responses).forEach(questionIdStr => {
        const questionId = parseInt(questionIdStr)
        const questionResponses = responses[questionId]
        const questionMapping = answerKeyMapping[questionId as keyof typeof answerKeyMapping]

        Object.keys(questionResponses).forEach(optionId => {
          const rank = questionResponses[optionId]
          const points = 8 - rank // Convert rank to points (1=7pts, 2=6pts, etc.)
          const giftName = questionMapping[optionId as keyof typeof questionMapping]
          
          if (giftName && rawScores.hasOwnProperty(giftName)) {
            rawScores[giftName] += points
          }
        })
      })

      // Calculate intensity levels using the formula: ((Raw Score - 14) / 84) * 100
      const calculatedResults: AssessmentResults = {}
      
      Object.keys(rawScores).forEach(giftName => {
        const rawScore = rawScores[giftName]
        const intensityLevel = Math.round(((rawScore - 14) / 84) * 100)
        
        calculatedResults[giftName] = {
          rawScore,
          intensityLevel: Math.max(0, Math.min(100, intensityLevel)), // Ensure 0-100 range
          gift: giftDetails[giftName as keyof typeof giftDetails]
        }
      })

      setResults(calculatedResults)
      setLoading(false)
    } catch (error) {
      console.error('Error calculating results:', error)
      setLoading(false)
    }
  }

  const retakeAssessment = () => {
    localStorage.removeItem('assessmentResponses')
    window.location.href = '/assessment'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Calculating your results...</p>
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <Trophy className="h-16 w-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Assessment Incomplete</h1>
          <p className="text-gray-600 mb-6">
            It looks like you haven't completed all 14 questions yet. Please complete the full assessment to see your results.
          </p>
          <Link href="/assessment">
            <Button className="bg-red-500 hover:bg-red-600 text-white">
              <ArrowRight className="mr-2 h-4 w-4" />
              Continue Assessment
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Sort results by intensity level for display
  const sortedResults = Object.entries(results)
    .sort(([,a], [,b]) => b.intensityLevel - a.intensityLevel)

  const chartData = sortedResults.map(([giftName, data]) => ({
    name: data.gift.name.replace('The ', ''),
    intensity: data.intensityLevel,
    color: data.gift.color
  }))

  const topGift = sortedResults[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <Trophy className="h-16 w-16 text-amber-500 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Motivational Gifts
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based on your responses, here's how God the Father has uniquely designed your motivational framework.
            </p>
          </div>

          {/* Primary Gift Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-lg mb-8 border-l-4"
            style={{ borderLeftColor: topGift[1].gift.color }}
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Primary Gift</h2>
              
              {/* Gift Logo */}
              <div className="flex justify-center mb-6">
                <div className="relative w-24 h-24 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-3">
                  <Image
                    src={topGift[1].gift.logoPath}
                    alt={`${topGift[1].gift.name} Logo`}
                    fill
                    className="object-contain drop-shadow-sm"
                    sizes="96px"
                  />
                </div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: topGift[1].gift.color }}>
                {topGift[1].gift.name}
              </h3>
              <p className="text-xl text-gray-600 mb-4">{topGift[1].gift.subtitle}</p>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="text-4xl font-bold mb-2" style={{ color: topGift[1].gift.color }}>
                  {topGift[1].intensityLevel}%
                </div>
                <p className="text-sm text-gray-600">Intensity Level</p>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed max-w-2xl mx-auto">
                {topGift[1].gift.description}
              </p>
              <Link href={topGift[1].gift.path}>
                <Button 
                  size="lg" 
                  className="text-white"
                  style={{ backgroundColor: topGift[1].gift.color }}
                >
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Explore This Gift
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Results Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl p-8 shadow-lg mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Complete Intensity Profile
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 11 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    interval={0}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    tick={{ fontSize: 10 }}
                    label={{ value: 'Intensity %', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 11 } }}
                  />
                  <Bar dataKey="intensity" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Detailed Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          >
            {sortedResults.map(([giftName, data], index) => (
              <motion.div
                key={giftName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-lg border-l-4"
                style={{ borderLeftColor: data.gift.color }}
              >
                {/* Gift Logo */}
                <div className="flex justify-center mb-4">
                  <div className="relative w-16 h-16 bg-white/95 backdrop-blur-sm rounded-xl shadow-md p-2">
                    <Image
                      src={data.gift.logoPath}
                      alt={`${data.gift.name} Logo`}
                      fill
                      className="object-contain drop-shadow-sm"
                      sizes="64px"
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{data.gift.name}</h3>
                  <div 
                    className="text-2xl font-bold"
                    style={{ color: data.gift.color }}
                  >
                    {data.intensityLevel}%
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">{data.gift.subtitle}</p>
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {data.gift.description}
                </p>
                <Link href={data.gift.path}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    style={{ borderColor: data.gift.color, color: data.gift.color }}
                  >
                    Learn More
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Understanding & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-8 text-white text-center mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">Understanding Your Results</h2>
            <p className="text-amber-100 leading-relaxed mb-6 max-w-3xl mx-auto">
              Your intensity levels show how strongly each motivational gift influences your personality and behavior. 
              Higher percentages indicate your primary operating patterns, while lower percentages represent secondary influences. 
              Remember, all seven gifts work together in your life—this assessment helps you understand your unique mix.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/understanding">
                <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Understand Your Profile
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={retakeAssessment}
                className="border-white text-white hover:bg-white hover:text-amber-600"
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Retake Assessment
              </Button>
            </div>
          </motion.div>

          {/* Biblical Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="text-center"
          >
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Remember the Foundation</h3>
              <p className="text-lg italic text-gray-700 mb-4">
                "For by the grace given me I say to every one of you: Do not think of yourself more highly than you ought, 
                but rather think of yourself with sober judgment, in accordance with the{' '}
                <span className="font-semibold text-amber-700">faith God has distributed</span> to each of you."
              </p>
              <p className="text-sm font-medium text-gray-600 mb-6">Romans 12:3</p>
              <Link href="/foundation">
                <Button variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                  Explore Biblical Foundation
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
