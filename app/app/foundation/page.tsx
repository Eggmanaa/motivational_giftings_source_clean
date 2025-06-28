
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Crown, Users, Cross, Flame } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function FoundationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-orange-50">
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
            The Biblical Foundation
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Understanding the scriptural basis for the Father's motivational gifts and how they fit 
            within the broader framework of divine gifts in the Trinity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-xl p-8 shadow-lg mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            The Father as Divine Architect
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="leading-relaxed mb-6">
              While other passages attribute spiritual gifts to the Holy Spirit (1 Corinthians 12) or to 
              Jesus Christ (Ephesians 4), Romans 12 points uniquely to <strong>God the Father</strong> as 
              the divine architect of our motivational design.
            </p>
            
            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-6">
              <p className="italic text-amber-900 text-lg mb-2">
                "For by the grace given me I say to every one of you: Do not think of yourself more 
                highly than you ought, but rather think of yourself with sober judgment, in accordance 
                with the <strong>faith God has distributed</strong> to each of you."
              </p>
              <p className="text-amber-800 font-medium">Romans 12:3</p>
            </div>

            <p className="leading-relaxed mb-6">
              The passage begins not with a list of gifts, but with a call to humility rooted in how we 
              were made. In this context, the "faith God has distributed" can be understood as the specific 
              <em>measure of grace</em> (v. 6) that forms our core motivational gift.
            </p>

            <p className="leading-relaxed">
              This is the key to "sober judgment." Our motivational wiring is not an achievement we earned, 
              but a portion of grace we were given by the Father. It is the foundational, operational style 
              He hardwired into our being before we took our first breath.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white rounded-xl p-8 shadow-lg mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            The Body Metaphor: Beautiful Interdependence
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="leading-relaxed mb-6">
              This understanding leads directly to Paul's metaphor of the body. Because we each have a 
              different measure and function, we are beautifully incomplete on our own.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6">
              <p className="italic text-blue-900 text-lg mb-2">
                "For just as each of us has one body with many members, and these members do not all 
                have the same function, so in Christ we, though many, form one body, and each member 
                belongs to all the others."
              </p>
              <p className="text-blue-800 font-medium">Romans 12:4-5</p>
            </div>

            <p className="leading-relaxed mb-6">
              Our gifts are not for us alone; they belong to the whole community, creating a necessary 
              and beautiful interdependence. There is no room for pride in having one gift or insecurity 
              in having another; we simply steward the portion we were given.
            </p>

            <p className="leading-relaxed">
              Therefore, as we explore these seven gifts, we do so not just for self-discovery, but to 
              learn how to love others more effectively. We learn to speak their motivational language, 
              answer their core questions, and celebrate the unique way the Father has designed each 
              person to contribute to His kingdom and our communities.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          <div className="bg-red-50 rounded-xl p-6 text-center">
            <Flame className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-900 mb-2">Holy Spirit's Gifts</h3>
            <p className="text-red-800 text-sm mb-2">1 Corinthians 12:4-11</p>
            <p className="text-red-700">Supernatural manifestations for miraculous works and spiritual warfare</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 text-center">
            <Cross className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">Jesus's Gifts</h3>
            <p className="text-blue-800 text-sm mb-2">Ephesians 4:11-16</p>
            <p className="text-blue-700">Ministry roles to equip the church for service and maturity</p>
          </div>

          <div className="bg-amber-50 rounded-xl p-6 text-center">
            <Crown className="h-12 w-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-amber-900 mb-2">Father's Gifts</h3>
            <p className="text-amber-800 text-sm mb-2">Romans 12:6-8</p>
            <p className="text-amber-700">Personality-based motivational drives wired at birth</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">A Foundation for Love</h2>
          <p className="text-amber-100 leading-relaxed mb-6 max-w-3xl mx-auto">
            Understanding the Father's gifts provides a biblical foundation for deeper relationships, 
            more effective service, and greater unity in the body of Christ. These motivational 
            frameworks help us understand not just what we do, but who we are at our core.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/understanding">
              <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-3">
                <Users className="mr-2 h-5 w-5" />
                Understand Your Profile
              </Button>
            </Link>
            <Link href="/catalyst">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-amber-600 px-8 py-3">
                Explore the 7 Gifts
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
