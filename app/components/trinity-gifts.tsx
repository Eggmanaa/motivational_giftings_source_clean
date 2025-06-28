
'use client'

import { motion } from 'framer-motion'
import { Flame, Cross, Crown } from 'lucide-react'

const trinityGifts = [
  {
    title: "The New Testament Gifts of the Holy Spirit",
    reference: "1 Corinthians 12:4-11",
    icon: Flame,
    color: "bg-red-500",
    description: "Supernatural, power-based manifestations that operate through believers for miraculous works, divine revelation, and spiritual warfare. These include gifts like tongues, prophecy, healing, and words of knowledge—supernatural abilities that transcend natural human capacity."
  },
  {
    title: "The Gifts of Jesus",
    reference: "Ephesians 4:11-16", 
    icon: Cross,
    color: "bg-blue-500",
    description: "Ministry orientations and callings that equip the church for service and maturity. These include apostles, prophets, evangelists, pastors, and teachers—specific roles designed to build up the body of Christ and prepare believers for works of service."
  },
  {
    title: "The Gifts of the Father",
    reference: "Romans 12:6-8",
    icon: Crown,
    color: "bg-amber-500",
    description: "Personality-based motivational drives that come wired into us at birth, forming the core of who we are and how we naturally operate in the world and the Church. These seven gifts shape our personalities, drive our decisions, and determine how we naturally approach life and relationships."
  }
]

export function TrinityGifts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            The Gifts of the Trinity
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scripture reveals a beautiful triad of divine gifts that operate in the life of every believer, 
            each originating from a different person of the Trinity and serving distinct purposes in God's kingdom.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {trinityGifts.map((gift, index) => (
            <motion.div
              key={gift.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${gift.color} text-white mb-6`}>
                <gift.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {gift.title}
              </h3>
              
              <p className="text-sm font-medium text-gray-600 mb-4">
                {gift.reference}
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                {gift.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-amber-50 rounded-lg p-8"
        >
          <h3 className="text-2xl font-bold text-amber-900 mb-4">
            Focus: The Gifts of the Father
          </h3>
          <p className="text-lg text-amber-800 leading-relaxed max-w-4xl mx-auto">
            This resource focuses specifically on the Father's gifts—the seven motivational frameworks that 
            form the foundation of your personality and drive how you naturally serve in God's kingdom. 
            Understanding these gifts helps you discover not just what you do, but who you are at your core.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
