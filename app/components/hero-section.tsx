
'use client'

import { motion } from 'framer-motion'
import { Heart, Book, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-100/20 to-orange-100/20 opacity-40" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <Image
                src="/The 7 Gifts of the Father Transparent Background.png"
                alt="The 7 Gifts of the Father"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            The 7 Motivational
            <span className="block text-amber-600">Giftings of the Father</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Discover the personality-based motivational drives that God the Father has wired into you at birth. 
            Explore how these seven gifts shape your decisions, relationships, and calling in His kingdom.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/assessment">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg">
                <Users className="mr-2 h-5 w-5" />
                Take the Assessment
              </Button>
            </Link>
            <Link href="/understanding">
              <Button variant="outline" size="lg" className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3 text-lg">
                <Users className="mr-2 h-5 w-5" />
                Discover Your Profile
              </Button>
            </Link>
            <Link href="/foundation">
              <Button variant="outline" size="lg" className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3 text-lg">
                <Book className="mr-2 h-5 w-5" />
                Biblical Foundation
              </Button>
            </Link>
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
    </section>
  )
}
