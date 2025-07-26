
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

interface SectionProps {
  params: { sectionId: string }
}

interface LikertQuestion {
  id: number
  text: string
  gift: string
}

interface ChoiceQuestion {
  id: number
  text: string
  options: {
    A: { text: string; gift: string }
    B: { text: string; gift: string }
  }
}

interface ScenarioQuestion {
  id: number
  scenario: string
  options: {
    id: number
    text: string
    gift: string
  }[]
}

const section1Questions: LikertQuestion[] = [
  { id: 1, text: "I naturally think in terms of long-range goals and strategic plans.", gift: "strategist" },
  { id: 2, text: "I am energized by challenging the status quo to bring about necessary change.", gift: "catalyst" },
  { id: 3, text: "I feel most satisfied when I have completed a practical task with excellence.", gift: "servant" },
  { id: 4, text: "Building many positive, encouraging relationships is one of my highest priorities.", gift: "enthusiast" },
  { id: 5, text: "My primary drive is to create an environment where people feel emotionally safe and accepted.", gift: "lover" },
  { id: 6, text: "I feel a deep need for quiet time alone to think, process, and recharge.", gift: "erudite" },
  { id: 7, text: "I am a good manager of resources (time, money, people) and use them wisely.", gift: "host" },
  { id: 8, text: "I am driven to build systems and structures that create order and ensure long-term success, and will see my plans come to fruition, even if it takes days, months, or years.", gift: "strategist" },
  { id: 9, text: "When I see a problem, my first instinct is to identify the root truth, even if it's uncomfortable.", gift: "catalyst" },
  { id: 10, text: "People describe me as meticulous and conscientious in the tasks I complete for them.", gift: "servant" },
  { id: 11, text: "I often verbally affirm others' potential and strengths in all spheres of my life.", gift: "enthusiast" },
  { id: 12, text: "I have a deep, intuitive sense of the emotional state of others and feel moved to undo their aloneness in places of pain.", gift: "lover" },
  { id: 13, text: "Before I accept something as fact, I feel compelled to research and validate it for myself.", gift: "erudite" },
  { id: 14, text: "I get great joy, and am gifted at being hospitable and making people feel comfortable and cherished.", gift: "host" },
  { id: 15, text: "I am a natural leader and take a long-term view of leadership and the development of others.", gift: "strategist" },
  { id: 16, text: "I am more concerned with integrity and authenticity than with keeping everyone comfortable.", gift: "catalyst" },
  { id: 17, text: "It frustrates me when I see people not doing their fair share of the work.", gift: "servant" },
  { id: 18, text: "I am energized by rallying people together around a hopeful, positive vision.", gift: "enthusiast" },
  { id: 19, text: "I am known for my long-suffering unconditional love and acceptance.", gift: "lover" },
  { id: 20, text: "I research deeper and more complex topics than most others just for the sake of knowing the information.", gift: "erudite" },
  { id: 21, text: "I usually have what others need, such as snacks, drinks, or other useful items, such as tissues, before others know that they need it.", gift: "host" },
  { id: 22, text: "I have goals in place and don't like to deviate from them until they are completed.", gift: "strategist" },
  { id: 23, text: "I am a pioneering spirit, always having new and innovative ideas and solutions.", gift: "catalyst" },
  { id: 24, text: "People can count on me to be dependable and to finish the tasks I start.", gift: "servant" },
  { id: 25, text: "I feel fulfilled when I can inspire and rally others to become passionate about what I am most passionate about at a given time.", gift: "enthusiast" },
  { id: 26, text: "I tend to deescalate conflict and am often a peacemaker.", gift: "lover" },
  { id: 27, text: "I am frustrated by superficial conversations that don't interest me and prefer deep, intellectually stimulating discussions.", gift: "erudite" },
  { id: 28, text: "I am super resourceful.", gift: "host" },
  { id: 29, text: "I have little patience for activities that do not align with the main goal or vision.", gift: "strategist" },
  { id: 30, text: "I feel compelled to speak up against injustice or hypocrisy.", gift: "catalyst" },
  { id: 31, text: "I show my love for others by taking practical action to meet their tangible needs.", gift: "servant" },
  { id: 32, text: "I am naturally optimistic and believe the best about people and situations.", gift: "enthusiast" },
  { id: 33, text: "I can become emotionally overwhelmed because I sometimes absorb the pain of others.", gift: "lover" },
  { id: 34, text: "I prefer to be alone studying the things I am passionate about or explaining them to interested individuals.", gift: "erudite" },
  { id: 35, text: "I enjoy stewarding and multiplying resources so I can be more generous.", gift: "host" },
  { id: 36, text: 'My motto could be, "Good leaders create a vision, articulate the vision, passionately own the vision, and relentlessly drive it to completion." - Jack Welch', gift: "strategist" },
  { id: 37, text: "I have a strong inner sense of what is right and wrong.", gift: "catalyst" },
  { id: 38, text: "I often notice and move to meet the practical needs in a room before anyone else does.", gift: "servant" },
  { id: 39, text: "I have a strong intuition about interpersonal dynamics and work to build bridges between people.", gift: "enthusiast" },
  { id: 40, text: "I am fiercely protective of the vulnerable and instinctively shield them from harm.", gift: "lover" },
  { id: 41, text: "I am not easily swayed by peer pressure or others' approval, as I have strong convictions and desires.", gift: "erudite" },
  { id: 42, text: "I view the resources I have as something I've been entrusted with for the benefit of others.", gift: "host" },
  { id: 43, text: "I excel at architecting a long-term plan and then delegating to the right people to bring that vision to reality.", gift: "strategist" },
  { id: 44, text: "I am compelled to challenge the status quo and uproot broken systems to achieve radical, not just incremental, transformation.", gift: "catalyst" },
  { id: 45, text: "I feel most fulfilled after a hard day of tangible, productive work.", gift: "servant" },
  { id: 46, text: "I'm energized by rallying people together, using fun and celebration to build connections and inspire a shared sense of optimism.", gift: "enthusiast" },
  { id: 47, text: "I feel most loved when someone listens to me with their whole heart and understands my feelings.", gift: "lover" },
  { id: 48, text: "I feel most loved when someone engages me in a deeply intellectual conversation.", gift: "erudite" },
  { id: 49, text: "I constantly am thinking about how myself and others can engage in wise financial stewardship.", gift: "host" }
]

const section2Questions: ChoiceQuestion[] = [
  {
    id: 50, text: "I am more driven to...",
    options: {
      A: { text: "Challenge a broken system to get to the truth.", gift: "catalyst" },
      B: { text: "Diligently complete the tasks needed to keep the current system running.", gift: "servant" }
    }
  },
  {
    id: 51, text: "I am more driven to...",
    options: {
      A: { text: "Inspire a group of people with a hopeful, positive vision.", gift: "enthusiast" },
      B: { text: "Confront a group with an uncomfortable reality that leads to transformation.", gift: "catalyst" }
    }
  },
  {
    id: 52, text: "I am more driven to...",
    options: {
      A: { text: "Speak a hard truth, even if it causes emotional discomfort.", gift: "catalyst" },
      B: { text: "Protect someone's feelings, even if it means avoiding a hard truth.", gift: "lover" }
    }
  },
  {
    id: 53, text: "When leading, my priority is...",
    options: {
      A: { text: "Ensuring the team stays the course on a well-thought-out master plan.", gift: "strategist" },
      B: { text: "Allowing for disruptive innovation that might improve upon the master plan.", gift: "catalyst" }
    }
  },
  {
    id: 54, text: "I am more drawn to...",
    options: {
      A: { text: "A deep, analytical dive into a complex subject.", gift: "erudite" },
      B: { text: "A bold, pioneering adventure that challenges my limits.", gift: "catalyst" }
    }
  },
  {
    id: 55, text: "My focus is more on...",
    options: {
      A: { text: "Wisely stewarding resources to fund a bold, risky, but potentially revolutionary idea or adventure.", gift: "catalyst" },
      B: { text: "Wisely stewarding resources to ensure long-term stability and security.", gift: "host" }
    }
  },
  {
    id: 56, text: "I prefer to show support by...",
    options: {
      A: { text: "Cheerfully rallying and encouraging the person.", gift: "enthusiast" },
      B: { text: "Practically helping them with their to-do list.", gift: "servant" }
    }
  },
  {
    id: 57, text: "I believe love is best expressed by...",
    options: {
      A: { text: "Providing tangible help and practical solutions.", gift: "servant" },
      B: { text: "Providing a safe, empathetic presence for someone's emotions.", gift: "lover" }
    }
  },
  {
    id: 58, text: "In a group project, I focus on...",
    options: {
      A: { text: "The long-term vision and overall strategy.", gift: "strategist" },
      B: { text: "The immediate tasks that need to be done right now.", gift: "servant" }
    }
  },
  {
    id: 59, text: "I am more likely to be...",
    options: {
      A: { text: "Frustrated by inaction and analysis paralysis.", gift: "servant" },
      B: { text: "Frustrated by rushed decisions made without thorough research.", gift: "erudite" }
    }
  },
  {
    id: 60, text: "When giving a gift, I am more concerned with...",
    options: {
      A: { text: "Ensuring everyone contributes fairly and the gift is practical.", gift: "servant" },
      B: { text: "Ensuring the gift is generous, empowering, and makes the recipient feel cherished.", gift: "host" }
    }
  },
  {
    id: 61, text: "A healthy relationship requires...",
    options: {
      A: { text: "Deep emotional safety and unconditional acceptance.", gift: "lover" },
      B: { text: "Uplifting joy and mutual celebration.", gift: "enthusiast" }
    }
  },
  {
    id: 62, text: "I am more inclined to...",
    options: {
      A: { text: "Let my decisions be guided by the emotional needs of the people involved.", gift: "lover" },
      B: { text: "Let my decisions be guided by the objective goals of the plan.", gift: "strategist" }
    }
  },
  {
    id: 63, text: "My approach to problems is more...",
    options: {
      A: { text: "Analytical and logical, based on verifiable facts.", gift: "erudite" },
      B: { text: "Empathetic and intuitive, based on people's feelings.", gift: "lover" }
    }
  },
  {
    id: 64, text: "When considering a large donation, I prioritize...",
    options: {
      A: { text: "The immediate emotional relief and comfort it will bring to an individual.", gift: "lover" },
      B: { text: "The long-term strategic impact and stewardship of the organization receiving it.", gift: "host" }
    }
  },
  {
    id: 65, text: "I am more energized by...",
    options: {
      A: { text: "Creating a detailed, systematic plan to achieve a goal.", gift: "strategist" },
      B: { text: "Inspiring and rallying a team towards a shared objective.", gift: "enthusiast" }
    }
  },
  {
    id: 66, text: "I find it more important to be...",
    options: {
      A: { text: "Intellectually rigorous and precise.", gift: "erudite" },
      B: { text: "Relationally warm and encouraging.", gift: "enthusiast" }
    }
  },
  {
    id: 67, text: "When planning an event, I focus more on...",
    options: {
      A: { text: "The relational atmosphere and ensuring people have fun and connect.", gift: "enthusiast" },
      B: { text: "The budget and resources, ensuring a high-quality experience through wise stewardship.", gift: "host" }
    }
  },
  {
    id: 68, text: "My leadership style is more focused on...",
    options: {
      A: { text: "Architecting brilliant, long-term systems and plans.", gift: "strategist" },
      B: { text: "Patiently mentoring individuals to help them master a subject.", gift: "erudite" }
    }
  },
  {
    id: 69, text: "I would rather...",
    options: {
      A: { text: "Build a detailed budget and investment plan.", gift: "host" },
      B: { text: "Build a comprehensive research paper with extensive citations.", gift: "erudite" }
    }
  },
  {
    id: 70, text: "When making a big decision, I trust...",
    options: {
      A: { text: "A strategic plan that lays out the path to a future goal.", gift: "strategist" },
      B: { text: "A prudent financial plan that ensures resources are used wisely.", gift: "host" }
    }
  }
]

const section3Questions: ScenarioQuestion[] = [
  {
    id: 1,
    scenario: "A volunteer project you are on is missing deadlines and team morale is plummeting.",
    options: [
      { id: 1, text: "Call an emergency meeting to re-architect the master plan, clarify the vision, and re-delegate tasks.", gift: "strategist" },
      { id: 2, text: "Privately check in with each team member to see how they are feeling, creating a safe space for them to voice concerns.", gift: "lover" },
      { id: 3, text: "Find the biggest practical bottleneck and just start doing the work yourself to get momentum going again.", gift: "servant" },
      { id: 4, text: "Directly confront the unspoken issue you believe is causing the failure, pushing for honesty to clear the air.", gift: "catalyst" }
    ]
  },
  {
    id: 2,
    scenario: "A close friend is devastated after being laid off from their job.",
    options: [
      { id: 1, text: "Immediately start reminding them of their strengths, telling them this is a setup for a comeback, and painting a positive picture of their future.", gift: "enthusiast" },
      { id: 2, text: "Offer a significant and thoughtful financial gift to cover their expenses for a month, empowering them to search for a new job without stress.", gift: "host" },
      { id: 3, text: "Spend hours with them researching the job market, analyzing their resume, and helping them build a logical, data-driven plan for their job search.", gift: "erudite" },
      { id: 4, text: "Sit with them in their grief, listen without judgment, and let them know you are there for them no matter what, validating their feelings of loss and fear.", gift: "lover" }
    ]
  },
  {
    id: 3,
    scenario: "You are on the planning committee for a large community-wide charity event.",
    options: [
      { id: 1, text: "Take charge of the budget and fundraising, ensuring every dollar is used wisely to create a high-quality, memorable, and generous experience.", gift: "host" },
      { id: 2, text: "Volunteer to be the MC or lead the welcoming committee, focusing on creating a fun, high-energy, and relational atmosphere.", gift: "enthusiast" },
      { id: 3, text: "Take on the role of overall event coordinator, developing the master timeline, defining roles for all teams, and making sure the event achieves its objective.", gift: "strategist" },
      { id: 4, text: "Sign up for the setup and teardown crew, quietly ensuring all the practical, hands-on work gets done with excellence.", gift: "servant" }
    ]
  },
  {
    id: 4,
    scenario: "You receive an unexpected financial windfall of $5,000.",
    options: [
      { id: 1, text: "Use it to fund a bold, adventurous trip, or invest it in a high-risk, high-reward idea you believe in.", gift: "catalyst" },
      { id: 2, text: "Put it toward a major long-term goal (like a down payment or a business plan), allocating it according to your life strategy.", gift: "strategist" },
      { id: 3, text: "Immediately think of a person or cause that could benefit and give a generous, empowering gift.", gift: "host" },
      { id: 4, text: "Spend it on a fantastic party or group vacation to create a lasting, joyful memory with the people you love.", gift: "enthusiast" }
    ]
  }
]

export default function AssessmentSection({ params }: SectionProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sectionId = parseInt(params.sectionId)
  const assessmentFor = searchParams?.get('for') || 'self'
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<any>({})
  const [isComplete, setIsComplete] = useState(false)

  const isForSelf = assessmentFor === 'self'
  const pronoun = isForSelf ? 'you' : 'they'
  const possessive = isForSelf ? 'your' : 'their'
  const subjective = isForSelf ? 'you' : 'the person'

  const getSectionData = () => {
    switch (sectionId) {
      case 1:
        return {
          title: 'Section 1 of 3: Core Profile',
          subtitle: `Rate how well each statement describes ${subjective}`,
          questions: section1Questions,
          type: 'likert'
        }
      case 2:
        return {
          title: 'Section 2 of 3: Priorities',
          subtitle: `Choose the statement that is MORE like ${subjective}, even if both apply to some degree`,
          questions: section2Questions,
          type: 'choice'
        }
      case 3:
        return {
          title: 'Section 3 of 3: Gifts in Action',
          subtitle: `For each scenario, choose the action ${subjective} would be MOST likely and LEAST likely to take`,
          questions: section3Questions,
          type: 'scenario'
        }
      default:
        return null
    }
  }

  const sectionData = getSectionData()
  
  if (!sectionData) {
    return <div>Invalid section</div>
  }

  const currentQuestion = sectionData.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === sectionData.questions.length - 1

  const handleLikertResponse = (value: number) => {
    setResponses({
      ...responses,
      [currentQuestion.id]: value
    })
  }

  const handleChoiceResponse = (choice: 'A' | 'B') => {
    setResponses({
      ...responses,
      [currentQuestion.id]: choice
    })
  }

  const handleScenarioResponse = (type: 'most' | 'least', optionId: number) => {
    const questionKey = currentQuestion.id
    setResponses({
      ...responses,
      [questionKey]: {
        ...responses[questionKey],
        [type]: optionId
      }
    })
  }

  const canProceed = () => {
    const response = responses[currentQuestion.id]
    if (sectionData.type === 'scenario') {
      return response?.most && response?.least && response.most !== response.least
    }
    return response !== undefined
  }

  const handleNext = () => {
    if (!canProceed()) return

    if (isLastQuestion) {
      // Save section responses and move to next section or results
      localStorage.setItem(`section${sectionId}Responses`, JSON.stringify(responses))
      localStorage.setItem('assessmentFor', assessmentFor)
      
      if (sectionId < 3) {
        router.push(`/assessment/section/${sectionId + 1}?for=${assessmentFor}`)
      } else {
        router.push(`/assessment/results?for=${assessmentFor}`)
      }
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    } else if (sectionId > 1) {
      router.push(`/assessment/section/${sectionId - 1}?for=${assessmentFor}`)
    } else {
      router.push('/assessment')
    }
  }

  const renderLikertQuestion = (question: LikertQuestion) => {
    const currentResponse = responses[question.id]
    const adjustedText = isForSelf ? question.text : question.text.replace(/I am /g, 'They are ').replace(/I /g, 'They ').replace(/my /g, 'their ').replace(/me /g, 'them ')

    return (
      <div className="space-y-6">
        <p className="text-lg text-gray-800 leading-relaxed">{adjustedText}</p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>Not at all like {pronoun}</span>
            <span>Very much like {pronoun}</span>
          </div>
          <div className="flex justify-center space-x-4">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                onClick={() => handleLikertResponse(value)}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-medium transition-colors ${
                  currentResponse === value
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-amber-400'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>
      </div>
    )
  }

  const renderChoiceQuestion = (question: ChoiceQuestion) => {
    const currentResponse = responses[question.id]
    const adjustedText = isForSelf ? question.text : question.text.replace(/I am /g, 'They are ').replace(/I /g, 'They ').replace(/my /g, 'their ').replace(/me /g, 'them ')
    
    return (
      <div className="space-y-6">
        <p className="text-lg text-gray-800 leading-relaxed font-medium">{adjustedText}</p>
        <div className="space-y-4">
          {Object.entries(question.options).map(([key, option]) => {
            const adjustedOptionText = isForSelf ? option.text : option.text.replace(/I am /g, 'They are ').replace(/I /g, 'They ').replace(/my /g, 'their ').replace(/me /g, 'them ')
            
            return (
              <button
                key={key}
                onClick={() => handleChoiceResponse(key as 'A' | 'B')}
                className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                  currentResponse === key
                    ? 'bg-amber-50 border-amber-400 text-amber-900'
                    : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <span className="font-medium">({key}) </span>
                {adjustedOptionText}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const renderScenarioQuestion = (question: ScenarioQuestion) => {
    const currentResponse = responses[question.id]
    
    return (
      <div className="space-y-6">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-medium text-gray-900 mb-2">Scenario #{question.id}</h3>
          <p className="text-gray-800 leading-relaxed">{question.scenario}</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-3">MOST Likely Action:</h4>
            <div className="space-y-2">
              {question.options.map((option) => (
                <button
                  key={`most-${option.id}`}
                  onClick={() => handleScenarioResponse('most', option.id)}
                  className={`w-full p-3 text-left text-sm rounded-lg border transition-colors ${
                    currentResponse?.most === option.id
                      ? 'bg-green-50 border-green-400 text-green-900'
                      : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <span className="font-medium">{option.id}. </span>
                  {option.text}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-red-800 mb-3">LEAST Likely Action:</h4>
            <div className="space-y-2">
              {question.options.map((option) => (
                <button
                  key={`least-${option.id}`}
                  onClick={() => handleScenarioResponse('least', option.id)}
                  className={`w-full p-3 text-left text-sm rounded-lg border transition-colors ${
                    currentResponse?.least === option.id
                      ? 'bg-red-50 border-red-400 text-red-900'
                      : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <span className="font-medium">{option.id}. </span>
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {sectionData.title}
            </h1>
            <p className="text-lg text-gray-700 mb-6">{sectionData.subtitle}</p>
            
            {/* Progress */}
            <div className="bg-white rounded-full p-2 shadow-sm max-w-md mx-auto">
              <div className="flex items-center justify-between text-sm font-medium text-gray-600">
                <span>Question {currentQuestionIndex + 1} of {sectionData.questions.length}</span>
                <span>{Math.round(((currentQuestionIndex + 1) / sectionData.questions.length) * 100)}%</span>
              </div>
              <div className="mt-2 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-amber-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / sectionData.questions.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            {sectionData.type === 'likert' && renderLikertQuestion(currentQuestion as LikertQuestion)}
            {sectionData.type === 'choice' && renderChoiceQuestion(currentQuestion as ChoiceQuestion)}
            {sectionData.type === 'scenario' && renderScenarioQuestion(currentQuestion as ScenarioQuestion)}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              onClick={handleBack}
              variant="outline"
              className="px-6 py-3"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3"
            >
              {isLastQuestion ? (sectionId < 3 ? 'Next Section' : 'View Results') : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
