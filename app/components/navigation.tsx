
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X, Home, BookOpen, Users, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'

const gifts = [
  { name: 'Catalyst', path: '/catalyst', color: 'bg-red-600' },
  { name: 'Servant', path: '/servant', color: 'bg-yellow-600' },
  { name: 'Erudite', path: '/erudite', color: 'bg-amber-800' },
  { name: 'Enthusiast', path: '/enthusiast', color: 'bg-rose-400' },
  { name: 'Host', path: '/host', color: 'bg-green-600' },
  { name: 'Strategist', path: '/strategist', color: 'bg-gray-500' },
  { name: 'Lover', path: '/lover', color: 'bg-purple-400' },
]

const mainNavItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Take Assessment', path: '/assessment', icon: Target },
  { name: 'Understanding Your Profile', path: '/understanding', icon: Users },
  { name: 'Biblical Foundation', path: '/foundation', icon: BookOpen },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-10 h-10 page-logo-enhancement">
              <Image
                src="/The 7 Gifts of the Father Transparent Background.png"
                alt="The 7 Gifts of the Father"
                fill
                className="object-contain"
                sizes="40px"
              />
            </div>
            <span className="font-bold text-lg text-gray-900">The 7 Gifts of the Father</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.path
                      ? "bg-amber-100 text-amber-900"
                      : "text-gray-700 hover:text-amber-900 hover:bg-gray-100"
                  )}
                >
                  <Icon className="h-4 w-4 inline mr-1" />
                  {item.name}
                </Link>
              )
            })}
            
            {/* Gifts Dropdown */}
            <div className="relative group">
              <Link href="/#gifts" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-amber-900 hover:bg-gray-100">
                The 7 Gifts
              </Link>
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  {gifts.map((gift) => (
                    <Link
                      key={gift.path}
                      href={gift.path}
                      className={cn(
                        "flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                        pathname === gift.path && "bg-amber-50 text-amber-900"
                      )}
                    >
                      <div className={cn("w-3 h-3 rounded-full mr-3", gift.color)} />
                      {gift.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            {mainNavItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium",
                    pathname === item.path
                      ? "bg-amber-100 text-amber-900"
                      : "text-gray-700 hover:text-amber-900 hover:bg-gray-100"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              )
            })}
            
            <div className="pt-2 border-t">
              <p className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase">The 7 Gifts</p>
              {gifts.map((gift) => (
                <Link
                  key={gift.path}
                  href={gift.path}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100",
                    pathname === gift.path && "bg-amber-50 text-amber-900"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <div className={cn("w-3 h-3 rounded-full mr-3", gift.color)} />
                  {gift.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
