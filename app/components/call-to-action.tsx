
'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Users, Book, Heart } from 'lucide-react'
import Link from 'next/link'

export function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Heart className="h-16 w-16 text-amber-600 mx-auto mb-8" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Begin Your Journey of Discovery
          </h2>
          
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Your motivational gifting is a grace-gift from the Father, designed for connection and service. 
            Use this knowledge not as a label, but as a tool to love God more deeply and His people more lavishly.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Users className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Understand Your Profile</h3>
              <p className="text-gray-600">Learn how your unique blend of gifts creates your motivational fingerprint.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Book className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Explore Biblical Truth</h3>
              <p className="text-gray-600">Ground your understanding in the solid foundation of Scripture.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Heart className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Transform Relationships</h3>
              <p className="text-gray-600">Learn to love others by speaking their motivational language.</p>
            </motion.div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/understanding">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3">
                Start Understanding Your Profile
              </Button>
            </Link>
            <Link href="/catalyst">
              <Button variant="outline" size="lg" className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3">
                Explore the First Gift
              </Button>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 italic">
              "Therefore, as we explore these seven gifts, we do so not just for self-discovery, 
              but to learn how to love others more effectively."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
