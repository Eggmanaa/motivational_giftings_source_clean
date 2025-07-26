
'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import { Trophy, ArrowRight, RotateCcw, Download, ChevronDown, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

// Question-to-Gift Mappings from requirements
const section1Mapping: Record<number, string> = {
  2: 'catalyst', 9: 'catalyst', 16: 'catalyst', 23: 'catalyst', 30: 'catalyst', 37: 'catalyst', 44: 'catalyst',
  3: 'servant', 10: 'servant', 17: 'servant', 24: 'servant', 31: 'servant', 38: 'servant', 45: 'servant',
  4: 'enthusiast', 11: 'enthusiast', 18: 'enthusiast', 25: 'enthusiast', 32: 'enthusiast', 39: 'enthusiast', 46: 'enthusiast',
  5: 'lover', 12: 'lover', 19: 'lover', 26: 'lover', 33: 'lover', 40: 'lover', 47: 'lover',
  1: 'strategist', 8: 'strategist', 15: 'strategist', 22: 'strategist', 29: 'strategist', 36: 'strategist', 43: 'strategist',
  6: 'erudite', 13: 'erudite', 20: 'erudite', 27: 'erudite', 34: 'erudite', 41: 'erudite', 48: 'erudite',
  7: 'host', 14: 'host', 21: 'host', 28: 'host', 35: 'host', 42: 'host', 49: 'host'
}

const section2Mapping: Record<number, Record<string, string>> = {
  50: { A: 'catalyst', B: 'servant' },
  51: { A: 'enthusiast', B: 'catalyst' },
  52: { A: 'catalyst', B: 'lover' },
  53: { A: 'strategist', B: 'catalyst' },
  54: { A: 'erudite', B: 'catalyst' },
  55: { A: 'catalyst', B: 'host' },
  56: { A: 'enthusiast', B: 'servant' },
  57: { A: 'servant', B: 'lover' },
  58: { A: 'strategist', B: 'servant' },
  59: { A: 'servant', B: 'erudite' },
  60: { A: 'servant', B: 'host' },
  61: { A: 'lover', B: 'enthusiast' },
  62: { A: 'lover', B: 'strategist' },
  63: { A: 'erudite', B: 'lover' },
  64: { A: 'lover', B: 'host' },
  65: { A: 'strategist', B: 'enthusiast' },
  66: { A: 'erudite', B: 'enthusiast' },
  67: { A: 'enthusiast', B: 'host' },
  68: { A: 'strategist', B: 'erudite' },
  69: { A: 'host', B: 'erudite' },
  70: { A: 'strategist', B: 'host' }
}

const section3Mapping: Record<number, Record<number, string>> = {
  1: { 1: 'strategist', 2: 'lover', 3: 'servant', 4: 'catalyst' },
  2: { 1: 'enthusiast', 2: 'host', 3: 'erudite', 4: 'lover' },
  3: { 1: 'host', 2: 'enthusiast', 3: 'strategist', 4: 'servant' },
  4: { 1: 'catalyst', 2: 'strategist', 3: 'host', 4: 'enthusiast' }
}

const giftDetails = {
  catalyst: {
    name: 'The Catalyst',
    subtitle: 'The Gift of Prophecy',
    path: '/catalyst',
    color: '#dc2626',
    logoPath: '/The Catalyst The Gift of Prophecy Logo.png',
    description: 'A visionary and pioneering force, driven by a need for truth and a passion for revolutionary transformation.'
  },
  servant: {
    name: 'The Servant of All',
    subtitle: 'The Gift of Service',
    path: '/servant',
    color: '#eab308',
    logoPath: '/The Servant of All The Gift of Service Logo.png',
    description: 'Possess a divine compulsion to meet practical needs through tangible action and faithful work.'
  },
  erudite: {
    name: 'The Erudite',
    subtitle: 'The Gift of Teaching',
    path: '/erudite',
    color: '#ea580c',
    logoPath: '/The Erudite The Gift of the Teacher Logo.png',
    description: 'Carry a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity.'
  },
  enthusiast: {
    name: 'The Enthusiast',
    subtitle: 'The Gift of Encouragement',
    path: '/enthusiast',
    color: '#f43f5e',
    logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
    description: 'Operate under a divine mandate to champion the potential in others and foster meaningful connections.'
  },
  host: {
    name: 'The Host',
    subtitle: 'The Gift of Giving',
    path: '/host',
    color: '#16a34a',
    logoPath: '/The Host The Gift of Giving Logo.png',
    description: 'Understand that all resources are entrusted to them for the benefit of others through strategic stewardship.'
  },
  strategist: {
    name: 'The Strategist',
    subtitle: 'The Gift of Leadership',
    path: '/strategist',
    color: '#6b7280',
    logoPath: '/The Strategist The Gift of Leadership Logo.png',
    description: 'Carry a divine capacity to see future possibilities and architect the systems required to make them reality.'
  },
  lover: {
    name: 'The Lover',
    subtitle: 'The Gift of Mercy',
    path: '/lover',
    color: '#a855f7',
    logoPath: '/The Lover The Gift of Mercy Logo.png',
    description: 'Carry a divine heart that beats with compassion for the suffering and wounded, bringing healing presence.'
  }
}

// Archetype combinations mapping
const archetypeDescriptions: Record<string, string> = {
  'catalyst-erudite-strategist': 'The Apex Visionary: Combining the Catalyst\'s transformational vision with the Erudite\'s intellectual depth and the Strategist\'s systematic approach, this archetype represents the pinnacle of visionary leadership. They see what needs to change, understand it deeply, and architect comprehensive plans to achieve revolutionary transformation.',
  'catalyst-erudite-servant': 'The Principled Reformer: This archetype blends the Catalyst\'s passion for truth with the Erudite\'s scholarly approach and the Servant\'s commitment to practical action. They reform systems not just with prophetic insight, but with rigorous research and diligent implementation.',
  'catalyst-erudite-host': 'The Scholarly Investor: Combining prophetic vision with intellectual rigor and strategic resource management, this archetype transforms systems through well-researched investments and thoughtful stewardship of resources for revolutionary change.',
  'catalyst-erudite-enthusiast': 'The Insightful Inspirer: This archetype merges the Catalyst\'s transformational vision with deep learning and inspirational communication, creating leaders who can both discern truth and motivate others to embrace necessary change with enthusiasm.',
  'catalyst-erudite-lover': 'The Compassionate Sage: Blending prophetic insight with intellectual wisdom and merciful understanding, this archetype brings transformation through truth delivered with deep compassion and scholarly depth.',
  'catalyst-strategist-servant': 'The Visionary Implementer: This archetype combines revolutionary vision with strategic planning and practical execution, ensuring that transformational ideas become systematic realities through careful implementation.',
  'catalyst-strategist-host': 'The Resourced Revolutionary: Merging prophetic transformation with strategic leadership and generous resource deployment, this archetype funds and leads revolutionary change through wise stewardship and long-term planning.',
  'catalyst-strategist-enthusiast': 'The Galvanizing Leader: This archetype combines transformational vision with strategic direction and inspirational motivation, creating leaders who can rally teams toward revolutionary goals with both passion and planning.',
  'catalyst-strategist-lover': 'The Protective Visionary: Blending prophetic insight with strategic thinking and merciful compassion, this archetype leads transformation while carefully protecting and caring for the people affected by change.',
  'servant-host-catalyst': 'The Practical Revolutionary: This archetype combines prophetic vision with practical service and generous resource sharing, ensuring that revolutionary ideas are grounded in tangible action and supported by wise stewardship.',
  'enthusiast-lover-catalyst': 'The Compassionate Agitator: Merging transformational truth-telling with inspirational encouragement and merciful love, this archetype brings change through passionate advocacy tempered by deep compassion for people.',
  'catalyst-servant-enthusiast': 'The Practical Pioneer: This archetype blends prophetic vision with diligent service and enthusiastic motivation, pioneering new paths through both revolutionary insight and practical, encouraging action.',
  'catalyst-servant-lover': 'The Compassionate Builder: Combining transformational vision with practical service and merciful love, this archetype builds new systems with both prophetic insight and deep care for human dignity and emotional well-being.',
  'catalyst-host-enthusiast': 'The Generous Pioneer: This archetype merges revolutionary vision with generous resource sharing and enthusiastic encouragement, pioneering change through both prophetic insight and joyful, generous support.',
  'catalyst-host-lover': 'The Resourced Healer: Blending transformational vision with generous stewardship and merciful compassion, this archetype brings healing change through wise resource deployment and deep empathy for those in need.'
}

interface AssessmentResult {
  rawScore: number
  finalScore: number
  intensityLevel: string
  gift: typeof giftDetails[keyof typeof giftDetails]
}

interface ArchetypeItemProps {
  archetype: { name: string; description: string }
  colors: { accent: string }
}

function ArchetypeItem({ archetype, colors }: ArchetypeItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="w-full">
        <div className={`rounded-lg p-4 flex items-center justify-between hover:opacity-90 transition-opacity`} style={{ backgroundColor: colors.accent }}>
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

function ResultsContent() {
  const [results, setResults] = useState<Record<string, AssessmentResult> | null>(null)
  const [loading, setLoading] = useState(true)
  const [topArchetype, setTopArchetype] = useState<{ name: string; description: string } | null>(null)
  const searchParams = useSearchParams()
  const assessmentFor = searchParams?.get('for') || 'self'

  const isForSelf = assessmentFor === 'self'
  const pronoun = isForSelf ? 'your' : 'their'
  const subject = isForSelf ? 'you' : 'they'

  useEffect(() => {
    calculateResults()
  }, [])

  const calculateResults = () => {
    try {
      // Get responses from all three sections
      const section1Responses = JSON.parse(localStorage.getItem('section1Responses') || '{}')
      const section2Responses = JSON.parse(localStorage.getItem('section2Responses') || '{}')
      const section3Responses = JSON.parse(localStorage.getItem('section3Responses') || '{}')

      // Initialize scores for each gift
      const rawScores: Record<string, number> = {
        catalyst: 0,
        servant: 0,
        erudite: 0,
        enthusiast: 0,
        host: 0,
        strategist: 0,
        lover: 0
      }

      // Calculate Section 1 scores (Likert scale: 1=0pts, 2=1pt, 3=2pts, 4=3pts, 5=4pts)
      Object.entries(section1Responses).forEach(([questionId, rating]) => {
        const gift = section1Mapping[parseInt(questionId)]
        if (gift && rawScores.hasOwnProperty(gift)) {
          rawScores[gift] += Math.max(0, (rating as number) - 1) // Convert 1-5 to 0-4 points
        }
      })

      // Calculate Section 2 scores (Forced-choice: 4 points for chosen option)
      Object.entries(section2Responses).forEach(([questionId, choice]) => {
        const questionMapping = section2Mapping[parseInt(questionId)]
        if (questionMapping && questionMapping[choice as string]) {
          const gift = questionMapping[choice as string]
          if (rawScores.hasOwnProperty(gift)) {
            rawScores[gift] += 4
          }
        }
      })

      // Calculate Section 3 scores (Situational: 4pts for MOST, 0pts for LEAST, 1pt for others)
      Object.entries(section3Responses).forEach(([scenarioId, response]) => {
        const scenarioMapping = section3Mapping[parseInt(scenarioId)]
        if (scenarioMapping && response) {
          const { most, least } = response as { most: number; least: number }
          
          // Award points to each option
          Object.entries(scenarioMapping).forEach(([optionId, gift]) => {
            const optionNum = parseInt(optionId)
            if (rawScores.hasOwnProperty(gift)) {
              if (optionNum === most) {
                rawScores[gift] += 4  // MOST likely
              } else if (optionNum === least) {
                rawScores[gift] += 0  // LEAST likely
              } else {
                rawScores[gift] += 1  // Other options
              }
            }
          })
        }
      })

      // Calculate final scores and intensity levels
      const calculatedResults: Record<string, AssessmentResult> = {}
      const chartData: Array<{ name: string; score: number; color: string }> = []

      Object.entries(rawScores).forEach(([giftKey, rawScore]) => {
        const finalScore = Math.round((rawScore / 60) * 100) // Max raw score is 60
        
        let intensityLevel: string
        if (finalScore >= 85) intensityLevel = 'Very High'
        else if (finalScore >= 61) intensityLevel = 'High'
        else if (finalScore >= 41) intensityLevel = 'Medium'
        else if (finalScore >= 16) intensityLevel = 'Low'
        else intensityLevel = 'Very Low'

        const gift = giftDetails[giftKey as keyof typeof giftDetails]
        
        calculatedResults[giftKey] = {
          rawScore,
          finalScore,
          intensityLevel,
          gift
        }

        chartData.push({
          name: gift.name.replace('The ', ''),
          score: finalScore,
          color: gift.color
        })
      })

      // Sort results by final score to determine top gifts
      const sortedResults = Object.entries(calculatedResults)
        .sort(([,a], [,b]) => b.finalScore - a.finalScore)
      
      // Get top 3 gifts for archetype determination
      const topThreeGifts = sortedResults.slice(0, 3).map(([key]) => key).sort()
      const archetypeKey = topThreeGifts.join('-')
      
      const archetypeDescription = archetypeDescriptions[archetypeKey]
      if (archetypeDescription) {
        // Extract archetype name from description
        const archetypeName = archetypeDescription.split(':')[0]
        setTopArchetype({
          name: archetypeName,
          description: archetypeDescription
        })
      }

      setResults(calculatedResults)
      setLoading(false)

    } catch (error) {
      console.error('Error calculating results:', error)
      setLoading(false)
    }
  }

  const getIntensityColor = (level: string) => {
    switch (level) {
      case 'Very High': return 'text-green-600 bg-green-50'
      case 'High': return 'text-blue-600 bg-blue-50'
      case 'Medium': return 'text-yellow-600 bg-yellow-50'
      case 'Low': return 'text-orange-600 bg-orange-50'
      case 'Very Low': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-700">Calculating {pronoun} results...</p>
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-700 mb-6">No assessment data found. Please take the assessment first.</p>
          <Link href="/assessment">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Take Assessment
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const sortedResults = Object.entries(results).sort(([,a], [,b]) => b.finalScore - a.finalScore)
  const topGift = sortedResults[0][1]
  const chartData = sortedResults.map(([key, result]) => ({
    name: result.gift.name.replace('The ', ''),
    score: result.finalScore,
    color: result.gift.color
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <Trophy className="h-16 w-16 text-amber-600 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {isForSelf ? 'Your' : 'Their'} Motivational Profile
            </h1>
            <p className="text-xl text-gray-700">
              {isForSelf ? 'Your' : 'Their'} unique God-given design revealed
            </p>
          </div>

          {/* Primary Gift */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="relative w-24 h-24">
                  <Image
                    src={topGift.gift.logoPath}
                    alt={`${topGift.gift.name} logo`}
                    fill
                    className="object-contain"
                    sizes="96px"
                  />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{topGift.gift.name}</h2>
              <p className="text-xl text-gray-600 mb-4">{topGift.gift.subtitle}</p>
              <div className="flex justify-center items-center space-x-4 mb-6">
                <div className={`px-4 py-2 rounded-lg font-medium ${getIntensityColor(topGift.intensityLevel)}`}>
                  {topGift.intensityLevel} ({topGift.finalScore}%)
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                {topGift.gift.description}
              </p>
            </div>
          </div>

          {/* Archetype Description */}
          {topArchetype && (
            <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                {isForSelf ? 'Your' : 'Their'} Personality Archetype
              </h3>
              <ArchetypeItem 
                archetype={topArchetype}
                colors={{ accent: topGift.gift.color }}
              />
            </div>
          )}

          {/* All Results Chart */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Complete Gift Profile</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [`${value}%`, 'Score']}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Detailed Scores</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedResults.map(([key, result], index) => (
                <div key={key} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="relative w-12 h-12 mr-4">
                      <Image
                        src={result.gift.logoPath}
                        alt={`${result.gift.name} logo`}
                        fill
                        className="object-contain"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{result.gift.name}</h4>
                      <p className="text-sm text-gray-600">{result.gift.subtitle}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Score:</span>
                      <span className="font-medium">{result.finalScore}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Intensity:</span>
                      <span className={`text-sm font-medium px-2 py-1 rounded ${getIntensityColor(result.intensityLevel)}`}>
                        {result.intensityLevel}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${result.finalScore}%`,
                          backgroundColor: result.gift.color
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={topGift.gift.path}>
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Explore {topGift.gift.name}
                </Button>
              </Link>
              <Link href="/assessment">
                <Button size="lg" variant="outline" className="px-8 py-4">
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Retake Assessment
                </Button>
              </Link>
            </div>
            <p className="text-sm text-gray-600 mt-8">
              Ready to explore all seven gifts and understand the complete picture?{' '}
              <Link href="/understanding" className="text-amber-600 hover:text-amber-700 font-medium">
                Learn about gift interactions
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-700">Loading results...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
