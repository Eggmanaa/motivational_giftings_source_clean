
'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface QuestionData {
  id: number
  question: string
  options: { id: string; text: string }[]
}

const questions: QuestionData[] = [
  {
    id: 1,
    question: "When I am part of a new group project, my natural tendency is to:",
    options: [
      { id: "A", text: "Ensure the project has a clear, long-term vision and a strategic plan to get there." },
      { id: "B", text: "Take immediate action, challenge the group to meet high standards, and get things moving." },
      { id: "C", text: "Understand the practical tasks involved and start working diligently to get the job done." },
      { id: "D", text: "Build positive relations with everyone and rally the group members to action." },
      { id: "E", text: "Take time to research the project's subject matter thoroughly so I can contribute meaningful insights." },
      { id: "F", text: "Pay attention to the emotional well-being of the team members, offering support, building consensus, and fostering harmony." },
      { id: "G", text: "Wisely manage the project's resources (time, budget, materials) to ensure a successful outcome." }
    ]
  },
  {
    id: 2,
    question: "A close friend comes to you deeply upset after a personal failure. Your first instinct is to:",
    options: [
      { id: "A", text: "Help them create a step-by-step plan to overcome this setback and get back on track." },
      { id: "B", text: "Offer practical help, like running errands or cooking a meal, to lighten their load." },
      { id: "C", text: "Sit with them in their pain, listening without judgment and making them feel safe, letting them know their feelings are valid and you won't leave their side." },
      { id: "D", text: "Logically analyze the situation with them to understand what went wrong and what can be learned." },
      { id: "E", text: "Frankly and honestly point out the root cause of the failure so they can learn and grow from it." },
      { id: "F", text: "Immediately start pointing out their strengths, re-framing the failure as a setup for a comeback, and inspiring them with a vision of future success." },
      { id: "G", text: "Offer to strategically invest in a solution for them—perhaps by connecting them to a key resource, paying for a course to help them, or funding a step that empowers them to succeed." }
    ]
  },
  {
    id: 3,
    question: "I feel the most fulfilled and energized when I am:",
    options: [
      { id: "A", text: "Finishing a task on my to-do list, knowing I did it with excellence and responsibility." },
      { id: "B", text: "Researching a topic I am passionate about, going a step deeper in my understanding of a complex topic." },
      { id: "C", text: "Successfully leading a team or organization toward a shared, meaningful goal." },
      { id: "D", text: "Seeing my generous contributions of time or money make a real difference in someone's life." },
      { id: "E", text: "Speaking truth that inspires or challenges others to improve themselves or a situation." },
      { id: "F", text: "Creating a fun, high-energy atmosphere where a group of people connect, celebrate, and are inspired toward a common goal." },
      { id: "G", text: "Sitting one-on-one with someone who is hurting, absorbing their pain, and providing a quiet, safe presence that brings them comfort and healing, and a deep connection between us." }
    ]
  },
  {
    id: 4,
    question: "When making a major financial decision, my primary focus is on:",
    options: [
      { id: "A", text: "How this decision aligns with my long-term strategic life plan." },
      { id: "B", text: "How the decision will be a wise and resourceful use of funds, providing the best value." },
      { id: "C", text: "Gathering all the facts and data to make the most logical and informed choice possible." },
      { id: "D", text: "How the decision will impact the peace and emotional security of my loved ones." },
      { id: "E", text: "How this decision can be a catalyst for transformation, either by funding a revolutionary idea, confronting a broken system, or taking a bold risk for a cause I believe in." },
      { id: "F", text: "The practical, immediate needs that this decision can solve or address." },
      { id: "G", text: "How this decision can create fun, memorable, and celebratory experiences that energize my relationships." }
    ]
  },
  {
    id: 5,
    question: "If I were to plan a large community event, the part I would enjoy most is:",
    options: [
      { id: "A", text: "Creating the overall vision, delegating roles, and overseeing the master plan." },
      { id: "B", text: "Getting my hands dirty and inspiring others to help out practically through my example of working hard." },
      { id: "C", text: "Managing the budget and resources with wisdom to create a beautiful, well-thought-out event that others will get to experience." },
      { id: "D", text: "Making sure the event has a clear, meaningful purpose that has the potential to change lives." },
      { id: "E", text: "Creating a fun, welcoming, and celebratory atmosphere where everyone connects and has a great time." },
      { id: "F", text: "Ensuring every attendee, especially those who might feel left out, feels cared for and valued." },
      { id: "G", text: "Researching and presenting the significance of the event to attendees." }
    ]
  },
  {
    id: 6,
    question: "My ideal way to spend a Saturday is:",
    options: [
      { id: "A", text: "Tackling and completing a project on my to-do list." },
      { id: "B", text: "Creating a peaceful, unhurried space to connect deeply with my loved ones, making sure they feel emotionally seen, safe, and unconditionally accepted." },
      { id: "C", text: "Quietly reading, studying, or exploring a topic that fascinates me." },
      { id: "D", text: "Spending quality time with friends, laughing, and strengthening our relationships." },
      { id: "E", text: "Hosting a get-together, providing incredible food and a welcoming atmosphere." },
      { id: "F", text: "Working on developing a new, innovative idea or speaking out about an important issue that I value." },
      { id: "G", text: "Focusing time and energy on activities or projects that get me closer to achieving one of my long-term goals." }
    ]
  },
  {
    id: 7,
    question: "The phrase that best describes what I value most in life is:",
    options: [
      { id: "A", text: "\"I architect systems and guide people toward a clear, long-range vision, finding fulfillment in building things that last and developing others' potential.\"" },
      { id: "B", text: "\"I am willing to do what it takes or go where I need to go to change the world.\"" },
      { id: "C", text: "\"I have an insatiable desire to know, research, and share the topics that I am interested in.\"" },
      { id: "D", text: "\"I will stop for the person who needs it and give them an experience of lavish love.\"" },
      { id: "E", text: "\"I live life to the fullest, creating experiences with those I love.\"" },
      { id: "F", text: "\"I show my love and care by working hard, serving, and providing for those I love.\"" },
      { id: "G", text: "\"I love to steward and multiply resources so I can strategically empower people and create experiences of generous hospitality.\"" }
    ]
  },
  {
    id: 8,
    question: "When facing a complex problem, I am most likely to:",
    options: [
      { id: "A", text: "Break it down into smaller, manageable tasks and start working on the first step." },
      { id: "B", text: "Step back to see the big picture and develop a systematic strategy to overcome it." },
      { id: "C", text: "Rally a team together, generating positive energy and brainstorming creative solutions in a collaborative, upbeat atmosphere." },
      { id: "D", text: "Identify the core principle or truth at the heart of the problem and get started on solving the issue right away." },
      { id: "E", text: "Withdraw to think deeply and analyze the problem from all angles before acting." },
      { id: "F", text: "Consider the emotional impact on everyone involved and seek a harmonious solution." },
      { id: "G", text: "Look for a creative, resourceful solution that makes the most of what is available." }
    ]
  },
  {
    id: 9,
    question: "I show people I care about them primarily by:",
    options: [
      { id: "A", text: "Being a trustworthy and dependable friend who finishes what I promise to do for them." },
      { id: "B", text: "Helping them find clarity by patiently analyzing their situation, researching solutions, and offering a well-thought-out, logical perspective." },
      { id: "C", text: "Helping them develop a plan for their future and reach their full potential." },
      { id: "D", text: "Giving others honest feedback, even if the truth is hard, because I want them to grow." },
      { id: "E", text: "Thoughtfully and generously providing for their needs with the resources I have, often through strategic gifts or financial support that empowers them." },
      { id: "F", text: "Verbally affirming their value, celebrating their successes with genuine excitement, and inspiring them with a vision of who they can become." },
      { id: "G", text: "Creating a safe harbor for their feelings, absorbing their anxieties without judgment, and fiercely protecting their emotional well-being." }
    ]
  },
  {
    id: 10,
    question: "In a discussion, I am most likely to be the one who:",
    options: [
      { id: "A", text: "Keeps the conversation focused on the main goal or vision." },
      { id: "B", text: "Lights up the room with positive energy, builds bridges between people, and motivates the group with an inspiring and optimistic perspective." },
      { id: "C", text: "Listens quietly and speaks only when I have a well-thought-out point to make." },
      { id: "D", text: "Activates others to action on a new idea or plan I came up with and becomes impatient with those impeding forward movement on the idea." },
      { id: "E", text: "Asks practical questions about the resources required, ensuring the ideas being discussed are financially sound and sustainable." },
      { id: "F", text: "Focuses on finding a practical, actionable solution to the issue at hand." },
      { id: "G", text: "Scans the room to sense unspoken hurts or tensions, gently mediates to protect individuals from feeling attacked, and ensures the emotional climate feels safe for everyone." }
    ]
  },
  {
    id: 11,
    question: "When I learn something new, I am most interested in:",
    options: [
      { id: "A", text: "How this new knowledge can be practically applied to solve a problem." },
      { id: "B", text: "Understanding the deep, underlying principles and validating the facts for myself." },
      { id: "C", text: "How I can use this new knowledge to impact, rally, and inspire those I love." },
      { id: "D", text: "How this knowledge fits into my larger future-oriented strategic plans." },
      { id: "E", text: "Whether this new information aligns with truth and high moral standards or could be innovated upon." },
      { id: "F", text: "How this knowledge can be managed or stewarded to benefit those I care about or the greater good." },
      { id: "G", text: "How this knowledge can help me better understand someone's pain, create emotional safety, or bring comfort and healing to a hurting heart." }
    ]
  },
  {
    id: 12,
    question: "When I receive an unexpected financial windfall, my first thought is:",
    options: [
      { id: "A", text: "How I can deploy it as part of a long-range plan to accelerate progress toward a key objective or vision." },
      { id: "B", text: "To use it to help someone I know who is in immediate, practical need." },
      { id: "C", text: "To use it to bring specific comfort, joy, hope or healing to someone who is hurting or close to me." },
      { id: "D", text: "To use it to fund an entrepreneurial venture or to go on a far-flung, wild adventure." },
      { id: "E", text: "To spend it on a fun, celebratory experience that brings people together and creates lasting, joyful memories." },
      { id: "F", text: "How I can steward and multiply this windfall to strategically empower others and fund generous, future opportunities." },
      { id: "G", text: "To take time to research the wisest, most logical way to use the money before doing anything." }
    ]
  },
  {
    id: 13,
    question: "What is most likely to frustrate you at work or in a volunteer setting?",
    options: [
      { id: "A", text: "An unwillingness to confront hard truths or a commitment to preserving a broken system out of fear." },
      { id: "B", text: "People who are not doing their fair share." },
      { id: "C", text: "A pessimistic, disconnected atmosphere." },
      { id: "D", text: "Lack of empathy or concern for people's feelings." },
      { id: "E", text: "A lack of staying on the stated agenda or the meeting not fitting into the larger vision." },
      { id: "F", text: "Superficial conversations and a lack of interest in deep thinking." },
      { id: "G", text: "Wasteful spending and poor management of resources." }
    ]
  },
  {
    id: 14,
    question: "When I look back on my life, I want to be known as someone who was:",
    options: [
      { id: "A", text: "A catalytic leader who inspired lasting life change." },
      { id: "B", text: "A dependable and diligent worker who served others faithfully." },
      { id: "C", text: "A source of joy and encouragement to everyone I met." },
      { id: "D", text: "A compassionate and merciful presence in a hurting world." },
      { id: "E", text: "A brilliant strategist who built things that lasted." },
      { id: "F", text: "Someone who always had knowledge on topics I was interested in and was a fount of wisdom for others when sought out." },
      { id: "G", text: "A generous and resourceful giver who managed my life with wisdom." }
    ]
  }
]

export default function QuestionPage({ params }: { params: { questionId: string } }) {
  const router = useRouter()
  const questionId = parseInt(params.questionId)
  const currentQuestion = questions.find(q => q.id === questionId)
  
  const [rankings, setRankings] = useState<Record<string, number>>({})
  const [allResponses, setAllResponses] = useState<Record<number, Record<string, number>>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  
  // Refs to prevent race conditions
  const savingRef = useRef(false)
  const currentRankingsRef = useRef<Record<string, number>>({})

  // Robust localStorage operations with error handling
  const saveToLocalStorage = useCallback((data: Record<number, Record<string, number>>) => {
    try {
      localStorage.setItem('assessmentResponses', JSON.stringify(data))
      return true
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
      return false
    }
  }, [])

  const loadFromLocalStorage = useCallback(() => {
    try {
      const saved = localStorage.getItem('assessmentResponses')
      return saved ? JSON.parse(saved) : {}
    } catch (error) {
      console.error('Failed to load from localStorage:', error)
      return {}
    }
  }, [])

  // Initialize and load data on mount and question change
  useEffect(() => {
    const initializeData = () => {
      setIsLoading(true)
      
      // Load all responses from localStorage
      const savedResponses = loadFromLocalStorage()
      setAllResponses(savedResponses)
      
      // Load current question rankings if they exist
      const currentQuestionData = savedResponses[questionId] || {}
      setRankings(currentQuestionData)
      currentRankingsRef.current = currentQuestionData
      
      setIsLoading(false)
    }

    initializeData()
  }, [questionId, loadFromLocalStorage])

  // Handle browser back/forward navigation properly
  useEffect(() => {
    // Save current state whenever we navigate to a new question
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      // Save current progress before page unload
      const currentRankings = currentRankingsRef.current
      const updatedResponses = {
        ...allResponses,
        [questionId]: currentRankings
      }
      saveToLocalStorage(updatedResponses)
    }

    // Save progress on browser navigation
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        const currentRankings = currentRankingsRef.current
        const updatedResponses = {
          ...allResponses,
          [questionId]: currentRankings
        }
        saveToLocalStorage(updatedResponses)
      }
    }

    // Handle browser back/forward buttons
    const handlePopState = (event: PopStateEvent) => {
      // Save current progress immediately
      const currentRankings = currentRankingsRef.current
      const updatedResponses = {
        ...allResponses,
        [questionId]: currentRankings
      }
      saveToLocalStorage(updatedResponses)
      
      // The browser will handle the navigation, we just ensure data is saved
    }

    // Add event listeners
    window.addEventListener('beforeunload', handleBeforeUnload)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('popstate', handlePopState)

    // Store current question state for browser navigation
    sessionStorage.setItem('currentAssessmentQuestion', questionId.toString())
    
    // Update browser history state with current question info
    const stateData = { 
      questionId, 
      path: `/assessment/question/${questionId}`,
      timestamp: Date.now()
    }
    window.history.replaceState(stateData, '', window.location.pathname)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [questionId, allResponses, saveToLocalStorage])

  // Update ref whenever rankings change
  useEffect(() => {
    currentRankingsRef.current = rankings
  }, [rankings])

  // Handle page load/refresh - restore state if user navigates directly to a question
  useEffect(() => {
    const handlePageLoad = () => {
      // Check if we have saved progress for this specific question
      const savedResponses = loadFromLocalStorage()
      const currentQuestionData = savedResponses[questionId]
      
      // If we have saved data for this question, restore it
      if (currentQuestionData && Object.keys(currentQuestionData).length > 0) {
        setRankings(currentQuestionData)
        currentRankingsRef.current = currentQuestionData
      }
      
      // Store the question visit to help with navigation tracking
      sessionStorage.setItem(`question_${questionId}_visited`, 'true')
    }

    // Run on mount if we haven't loaded data yet
    if (!isLoading) {
      handlePageLoad()
    }
  }, [questionId, loadFromLocalStorage, isLoading])

  const handleRankingChange = useCallback((optionId: string, rank: number) => {
    if (isSaving || savingRef.current) return // Prevent changes during save

    setRankings(prevRankings => {
      const newRankings = { ...prevRankings }
      
      // Remove the rank from any other option that might have it
      Object.keys(newRankings).forEach(key => {
        if (newRankings[key] === rank) {
          delete newRankings[key]
        }
      })
      
      // Set the new ranking
      newRankings[optionId] = rank
      
      // Auto-save current rankings to prevent data loss
      const updatedAllResponses = {
        ...allResponses,
        [questionId]: newRankings
      }
      
      // Save immediately to localStorage and state
      saveToLocalStorage(updatedAllResponses)
      setAllResponses(updatedAllResponses)
      
      return newRankings
    })
  }, [questionId, allResponses, saveToLocalStorage, isSaving])

  const saveAndContinue = useCallback(async () => {
    if (savingRef.current || isSaving) return // Prevent double-save
    
    savingRef.current = true
    setIsSaving(true)

    try {
      // Get the most current rankings
      const currentRankings = currentRankingsRef.current
      
      // Create updated responses with current question's rankings
      const updatedResponses = {
        ...allResponses,
        [questionId]: currentRankings
      }

      // Save to localStorage with error handling
      const saveSuccess = saveToLocalStorage(updatedResponses)
      
      if (saveSuccess) {
        // Update state
        setAllResponses(updatedResponses)
        
        // Small delay to ensure save completion
        await new Promise(resolve => setTimeout(resolve, 100))
        
        // Navigate to next question or results
        if (questionId < 14) {
          router.push(`/assessment/question/${questionId + 1}`)
        } else {
          router.push('/assessment/results')
        }
      } else {
        // Handle save failure
        alert('Failed to save your responses. Please try again.')
      }
    } catch (error) {
      console.error('Error in saveAndContinue:', error)
      alert('An error occurred while saving. Please try again.')
    } finally {
      savingRef.current = false
      setIsSaving(false)
    }
  }, [questionId, allResponses, saveToLocalStorage, router, isSaving])

  const goBack = useCallback(() => {
    if (isSaving || savingRef.current) return // Prevent navigation during save
    
    // Save current progress before going back
    const currentRankings = currentRankingsRef.current
    const updatedResponses = {
      ...allResponses,
      [questionId]: currentRankings
    }
    saveToLocalStorage(updatedResponses)
    setAllResponses(updatedResponses)

    // Navigate to previous question or assessment start
    if (questionId > 1) {
      router.push(`/assessment/question/${questionId - 1}`)
    } else {
      router.push('/assessment')
    }
  }, [questionId, allResponses, saveToLocalStorage, router, isSaving])

  const resetRankings = useCallback(() => {
    if (isSaving || savingRef.current) return // Prevent reset during save
    
    setRankings({})
    currentRankingsRef.current = {}
    
    // Also remove from localStorage
    const updatedResponses = { ...allResponses }
    delete updatedResponses[questionId]
    saveToLocalStorage(updatedResponses)
    setAllResponses(updatedResponses)
  }, [questionId, allResponses, saveToLocalStorage, isSaving])

  const isComplete = Object.keys(rankings).length === 7 && 
    new Set(Object.values(rankings)).size === 7 &&
    Math.min(...Object.values(rankings)) === 1 &&
    Math.max(...Object.values(rankings)) === 7

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading question...</p>
        </div>
      </div>
    )
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Question Not Found</h1>
          <p className="text-gray-600 mb-6">The requested question could not be found.</p>
          <Link href="/assessment">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white">
              Return to Assessment
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-gray-600">
                Question {questionId} of 14
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round((questionId / 14) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(questionId / 14) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              {currentQuestion.question}
            </h1>

            <div className="space-y-4">
              {currentQuestion.options.map((option) => (
                <div key={option.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full text-sm font-medium text-gray-600">
                        {option.id}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 mb-3">{option.text}</p>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5, 6, 7].map((rank) => (
                          <button
                            key={rank}
                            onClick={() => handleRankingChange(option.id, rank)}
                            className={`w-8 h-8 rounded-full border-2 text-sm font-medium transition-all ${
                              rankings[option.id] === rank
                                ? 'bg-blue-500 border-blue-500 text-white'
                                : 'border-gray-300 text-gray-600 hover:border-blue-300'
                            }`}
                          >
                            {rank}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-sm text-gray-600">
              <p className="mb-2">
                <strong>Instructions:</strong> Rank each option from 1 (most like you) to 7 (least like you). 
                Use each number only once.
              </p>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <p>
                  Selected rankings: {Object.keys(rankings).length}/7 
                  {Object.keys(rankings).length > 0 && (
                    <span className="ml-2">
                      ({Object.values(rankings).sort((a, b) => a - b).join(', ')})
                    </span>
                  )}
                </p>
                <p className="text-xs text-green-600">
                  Questions completed: {Object.keys(allResponses).length}/14
                  {Object.keys(allResponses).length > 0 && " ✓ Auto-saved"}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button
              variant="outline"
              onClick={goBack}
              disabled={isSaving}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {questionId === 1 ? 'Back to Start' : 'Previous Question'}
            </Button>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={resetRankings}
                disabled={isSaving}
                className="flex items-center"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>

              <Button
                onClick={saveAndContinue}
                disabled={!isComplete || isSaving}
                className={`flex items-center ${
                  isComplete && !isSaving
                    ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    {questionId === 14 ? 'View Results' : 'Next Question'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
