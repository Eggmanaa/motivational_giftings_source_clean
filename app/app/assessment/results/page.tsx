
'use client'

import { useState, useEffect, Suspense } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import { Trophy, ArrowRight, RotateCcw, Download, ChevronDown, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import Link from 'next/link'
import Image from 'next/image'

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

// Full Archetype Descriptions with Complete Details
const archetypeDescriptions: Record<string, string> = {
  'catalyst-erudite-strategist': 'The Apex Visionary is the ultimate architect of transformation. This individual embodies a powerful and often intimidating fusion of revolutionary insight, intellectual rigor, and strategic execution. They are not content to merely challenge the status quo (Catalyst); they must first deconstruct it with exhaustive research to prove its flaws (Erudite), and then design a comprehensive, long-range, and brilliant plan to replace it (Strategist). Their personality is marked by an intense, almost sacred drive to create systems, movements, and institutions that are not just effective, but are built on a foundation of unimpeachable truth and logic. They are the person who can see the fatal flaw in a century-old tradition, spend a year in the archives proving their case, and emerge with a ten-year plan for a new, superior model.\n\nThe inner world of the Apex Visionary is a constant, high-stakes negotiation between three powerful core questions. The Catalyst\'s drive asks, "What is the truth that will unlock transformation here?" This intuitive spark is immediately handed off to the Erudite, who rigorously vets it by asking, "Is this concept intellectually sound and worthy of my energy?" Only when a truth has been thoroughly validated can the Strategist engage with its core question: "Where are we going, and what is the absolute best way to get there?" This internal process makes them deliberate and incredibly thorough. They cannot act without a clear "why," a validated "what," and a brilliant "how."\n\nThis potent combination makes them natural founders of universities, think tanks, and revolutionary movements. They lead not through personal charisma but through the undeniable power of their vision and the clarity of their plan. However, their greatest challenge lies in the gap between their grand designs and the messy reality of human emotion. Their combined tendency toward the Catalyst\'s harsh judgment, the Erudite\'s intellectual pride, and the Strategist\'s focus on the plan over people can make them seem aloof, impatient, or disconnected. Their life\'s journey is to learn to temper their powerful vision with grace, recognizing that the most brilliant plan is useless if it fails to win the hearts of the people it is meant to serve.',
  
  'catalyst-erudite-servant': 'The Principled Reformer is a potent blend of intellectual fire and humble, meticulous work. This individual carries the Catalyst\'s unyielding drive for truth and transformation, but this passion is disciplined by the Erudite\'s demand for accuracy and then given hands and feet by the Servant\'s compulsion for tangible action. They are not the revolutionary who merely shouts from the soapbox; they are the one who has already written the well-researched manifesto, and is now quietly organizing the supply lines, printing the pamphlets, and ensuring the work of change gets done with excellence. Their personality is a fascinating mix of visionary courage and conscientious diligence.\n\nThe harmony of these gifts resolves a key point of tension. The Erudite\'s inclination toward "prolonged analysis" and the Catalyst\'s "swift intuition" are brought into a productive rhythm by the Servant\'s grounding question: "What needs to be done, and who is doing it?" This forces their big ideas to become practical. They are compelled to test their theories in the real world, to see if their principles can withstand the friction of reality. This makes their reforms exceptionally robust and sustainable. They don\'t just deconstruct a broken system; they simultaneously build a better, more practical one in its place, often through their own tireless effort.\n\nTheir unique contribution is to embody principled change. They inspire others not through soaring rhetoric, but through the integrity of their work and the clarity of their thought. They are the investigative journalist who not only exposes corruption (Catalyst/Erudite) but also creates a non-profit to help the victims (Servant). Their challenge is a vulnerability to burnout and a martyrdom complex. The weight of knowing what\'s wrong (Catalyst), feeling the responsibility to research it fully (Erudite), and being compelled to do the work themselves (Servant) can be crushing. Learning to delegate and to trust others to share the load is critical for their long-term effectiveness.',
  
  'catalyst-erudite-host': 'The Scholarly Investor is a revolutionary with a portfolio. This archetype combines the Catalyst\'s drive to uproot and transform with the Erudite\'s analytical rigor and the Host\'s genius for stewarding and multiplying resources. They see a broken world not just as a problem to be solved, but as an opportunity for strategic investment. Their core motivation is to identify transformative, truth-based ideas and then provide the capital and structure needed to bring them to scale. They are the venture philanthropist who doesn\'t just write checks, but performs intense due diligence to find the most innovative non-profits, funding the ones with the most disruptive and well-researched models for change.\n\nThe internal dynamic of this archetype is one of validation and provision. The Catalyst\'s intuitive hit—"This is the truth that will change everything!"—is immediately subjected to the Erudite\'s scrutiny: "Is this idea sound? Is the data valid? Is this worthy of investment?" Once the idea passes this intellectual stress test, the Host\'s mind takes over, asking, "How can we steward our resources to give this idea the greatest possible impact?" This process prevents the impulsive risk-taking of a pure Catalyst and grounds their revolutionary zeal in prudent, well-researched financial strategy. They are the "Resourced Revolutionary" and "Wise Investor" combined into a single, powerful force for change.\n\nTheir leadership style is that of an empowering benefactor. They create opportunities for others by funding scholarships, research grants, and start-ups that align with their vision for a better future. Their challenge lies in the Host\'s potential for "controlling generosity." They must learn to release control, to trust the leaders they invest in, and to avoid micromanaging the projects they fund. Their highest calling is to become a cheerful giver whose investments are guided by validated truth, empowering others to build the new world they so clearly envision.',
  
  'catalyst-erudite-enthusiast': 'The Insightful Inspirer is a rare and powerful communicator who bridges the worlds of profound truth and human connection. This individual possesses the Catalyst\'s discerning eye for what is true and transformative, the Erudite\'s ability to understand and articulate complex ideas with clarity, and the Enthusiast\'s magnetic gift for rallying and inspiring people. They are the "Rallying Reformer" and the "Engaging Professor" combined, capable of taking a difficult, even disruptive, truth and framing it within a narrative of hope and possibility that people are excited to be a part of.\n\nThe synergy of these gifts creates a remarkable communication style. The raw, often harsh, truth of the Catalyst is filtered through the Erudite\'s patient and logical framework, making it understandable rather than just confrontational. Then, the Enthusiast infuses this well-reasoned message with infectious optimism and relational warmth. The result is a person who can stand before a crowd, call out a deep-seated problem (Catalyst), explain its root causes with brilliant clarity (Erudite), and then paint a compelling picture of a better future that makes everyone want to sign up for the journey (Enthusiast). They answer the core questions of their audience simultaneously: providing the truth the Catalyst craves, the substance the Erudite respects, and the bond the Enthusiast needs.\n\nThey are natural thought leaders, keynote speakers, and movement builders. Their unique gift is to make wisdom accessible and truth attractive. The primary tension they must manage is between the Catalyst\'s drive for "raw truth" and the Enthusiast\'s desire for "positive harmony." This can create an internal struggle between saying what needs to be said and maintaining relational peace. When they learn to hold this tension, they become masters of timing and tone, knowing when to challenge and when to encourage. Their greatest pitfall is the Enthusiast\'s vulnerability to a "superstar persona," where the affirmation they receive for their gifts becomes more important than the truth they are called to deliver. Humility is the anchor that keeps their powerful gift pure.',
  
  'catalyst-erudite-lover': 'The Compassionate Sage embodies a beautiful and often internally tense harmony of truth and grace. This archetype is driven by the Catalyst\'s relentless pursuit of transformative truth and the Erudite\'s hunger for deep understanding, but both of these intense drives are filtered through the Lover\'s profound empathy and sensitivity to the human heart. They are compelled to speak the truth, but they are acutely aware of the pain that truth can cause. This makes them uniquely equipped to be healers of the deepest wounds, offering counsel that is both unflinchingly honest and unconditionally loving.\n\nThis archetype is the living resolution to one of the most significant points of contention in the motivational framework: the clash between the Catalyst\'s "brutal honesty" and the Lover\'s need for "emotional safety." The Compassionate Sage does not choose one over the other; they integrate them. Their process involves first discerning the truth of a situation with visionary clarity (Catalyst), then understanding its complexities with intellectual rigor (Erudite), and finally, prayerfully considering how to communicate that truth in a way that honors and protects the heart of the recipient (Lover). They instinctively know that for truth to be truly healing, it must be delivered in a vessel of love.\n\nThey are the "Compassionate Challenger" and the "Wise Counselor" in one person. They excel as therapists, spiritual directors, and trusted mentors who are sought out for their ability to navigate life\'s most painful and complex issues. Their presence creates a rare environment of psychological safety where people feel they can confront their deepest flaws without fear of judgment. The primary challenge for the Compassionate Sage is emotional exhaustion. Bearing the weight of others\' pain (Lover) while wrestling with hard truths (Catalyst/Erudite) can lead to "emotional overwhelm." Establishing strong personal boundaries and practices of self-care is not a luxury for them; it is essential for their survival and continued effectiveness.',
  
  'catalyst-strategist-servant': 'The Visionary Implementer is a force of pragmatic revolution. This individual marries the Catalyst\'s disruptive, game-changing vision with the Strategist\'s architectural mind for planning and the Servant\'s relentless, hands-on work ethic. They are the ultimate "why" and "how" person, but with a crucial addition: the "now." They don\'t just see the future and draw the blueprint; they are the first to pick up a hammer and start building it. Their personality is a dynamic blend of go-getting adventurousness, systematic goal-orientation, and conscientious dependability.\n\nThis combination creates a powerful cycle of innovation and execution. The Catalyst provides the breakthrough idea—the "what if" that shatters existing paradigms. The Strategist immediately begins to architect the system, asking "What\'s the best way to get there?" and breaking the vision down into a logical sequence of goals and milestones. But where some visionaries might stop, the Servant\'s influence kicks in, asking the vital question, "What needs to be done today?" This grounds the entire enterprise in immediate, tangible action. They are the "Visionary Architect" who is also the "Master Implementer," ensuring that the grand plan doesn\'t just stay on a whiteboard.\n\nThese individuals are exceptional start-up founders, project managers for innovative initiatives, and turn-around specialists. They thrive in environments that require both radical new thinking and disciplined execution. The central tension they navigate is between the Catalyst\'s desire for "impulsive revolution" and the Servant\'s need for "orderly process." The Strategist gift often acts as the mediator, channeling the revolutionary energy into a structured, actionable plan that the Servant can execute with excellence. Their greatest challenge is impatience. The combined speed of the Catalyst and the goal-focus of the Strategist can make them frustrated with anyone who can\'t keep up, potentially leading them to devalue the contributions of others. Learning to build and empower a team, rather than trying to do it all themselves, is their key to scalable success.',
  
  'catalyst-strategist-host': 'The Resourced Revolutionary is a kingdom builder in the truest sense. This archetype possesses the Catalyst\'s bold, world-changing vision, the Strategist\'s genius for long-range planning, and the Host\'s ability to generate and steward the resources necessary to fund the revolution. They think in terms of decades and generations, architecting and financing large-scale movements that aim to transform society. They don\'t just have an idea; they have a business plan, a fundraising strategy, and the vision to build an endowment that will outlive them.\n\nThe synergy between these three gifts is exceptionally powerful. The Catalyst identifies the broken system and envisions a new reality. The Strategist designs the institution—the university, the foundation, the social enterprise—that will bring that new reality into being. Then, the Host provides the fuel for the engine, expertly multiplying resources and making prudent investments to ensure the vision is not only launched but sustained for the long haul. This archetype resolves the inherent conflict between the Catalyst\'s "bold risk" and the Host\'s "wise stewardship." The Strategist\'s influence allows them to take calculated, visionary risks that are backed by a sound, long-term financial plan, satisfying both the desire for revolution and the need for prudence.\n\nThey are the founders of major philanthropic foundations, the builders of enduring ministries, and the social entrepreneurs who create for-profit companies to fund non-profit work. Their leadership is characterized by a rare combination of moral courage and financial acumen. The core challenge for the Resourced Revolutionary lies in the temptation to believe that resources alone can solve problems. They must constantly guard against the Host\'s tendency to micromanage their investments and the Strategist\'s focus on the plan over people. Their highest calling is to remember that their greatest resource is not their money, but the people their vision is meant to empower. They succeed when they build not just institutions, but communities.',
  
  'catalyst-strategist-enthusiast': 'The Galvanizing Leader is a potent combination of vision, strategy, and inspiration. This individual blends the Catalyst\'s disruptive truth-telling, the Strategist\'s clear-eyed planning, and the Enthusiast\'s magnetic ability to rally people around a cause. They are uniquely capable of seeing what needs to change, architecting the plan to get there, and inspiring a loyal team to join them on the adventure with passion and commitment. They are the leader who can deliver hard news about the company\'s challenges in one breath and, in the next, paint such a compelling picture of the future that the team leaves the meeting more energized than ever.\n\nThis archetype\'s power lies in its ability to manage and merge seemingly contradictory energies. The Catalyst\'s drive for transformation provides the "why." The Strategist\'s architectural mind provides the "how." And the Enthusiast\'s relational gift provides the "who"—the motivated, aligned team that will make it all happen. They are a "Visionary Architect" and an "Inspirational Leader" rolled into one. This blend allows them to answer the core questions of a diverse team: they provide the clear direction a Strategist needs, the authentic mission a Catalyst craves, and the sense of shared purpose and connection an Enthusiast thrives on.\n\nThey excel as CEOs, political leaders, and heads of movements. They don\'t just manage; they mobilize. The central tension they must navigate is between the Catalyst\'s uncompromising directness and the Enthusiast\'s desire for positive harmony. If unbalanced, they can either become too harsh, alienating their team, or too focused on being liked, watering down the necessary hard truths. When they find the sweet spot, they lead with what could be called "inspirational honesty." Their greatest pitfall is the combined drive of all three gifts for forward momentum, which can lead to burnout for both themselves and their teams. Learning to build rhythms of rest and celebration into their strategic plans is crucial for sustaining the very passion that makes them so effective.',
  
  'catalyst-strategist-lover': 'The Protective Visionary is a leader who weds transformative vision with a shepherd\'s heart. This archetype carries the Catalyst\'s passion to challenge brokenness and the Strategist\'s clarity to build a better future, but both of these powerful drives are deeply tempered by the Lover\'s profound compassion for people. They are compelled to lead others toward a new destination, but they are unwilling to sacrifice the well-being of the flock for the sake of the journey. Their leadership is marked by a rare combination of decisive courage and gentle care.\n\nThis blend creates a leader who holds two critical questions in constant, sacred tension: the Strategist\'s "Where are we going, and what\'s the best way to get there?" and the Lover\'s "Is this a safe place for the heart?" The Catalyst\'s drive for transformation provides the energy and urgency, but the Lover\'s influence ensures that the pace and process honor human dignity. They are compelled to create change, but not at the expense of breaking people. This makes them exceptional leaders during times of organizational transition, merger, or crisis, where both bold leadership and pastoral care are required.\n\nThey are the "Wise Shepherd" and the "Compassionate Strategist" combined. They excel as senior pastors, non-profit directors, and leaders of teams facing difficult circumstances. Their unique gift is the ability to lead with both clarity and compassion, providing direction without abandoning empathy. The primary challenge for the Protective Visionary is the potential for decision paralysis. The Lover\'s concern for everyone\'s well-being can conflict with the Catalyst\'s urgency for change, creating an internal gridlock where they struggle to act decisively. Learning to make hard decisions while maintaining a shepherd\'s heart—to be both tender and tough—is their lifelong journey. Their greatest strength becomes their greatest weakness when their desire to protect everyone prevents them from making the difficult but necessary choices that leadership requires.',
  
  'catalyst-servant-enthusiast': 'The Practical Pioneer is an inspiring change-agent who combines transformative vision with hands-on work and infectious enthusiasm. This archetype brings together the Catalyst\'s drive for revolutionary change, the Servant\'s commitment to practical action, and the Enthusiast\'s gift for motivating and encouraging others. They pioneer new paths not just through bold ideas, but through joyful, practical work that invites others to join the adventure of building something better.\n\nThe synergy of these gifts creates a unique approach to leadership and change. The Catalyst provides the vision for what could be different, the Servant ensures that vision is grounded in practical, achievable action, and the Enthusiast infuses the entire endeavor with joy and community spirit. They are the startup founder who not only has a revolutionary idea but also rolls up their sleeves to do the work while creating a culture where everyone feels valued and excited to contribute.\n\nTheir leadership style is characterized by leading through example, enthusiasm, and hands-on involvement. They don\'t just direct others; they work alongside them, creating an environment where hard work feels like a joyful mission rather than drudgery. The primary tension they navigate is between the Catalyst\'s urgency for change and the need to maintain the positive, encouraging environment that the Enthusiast creates. When balanced, they become powerful pioneers who can launch new ventures while building strong, motivated teams committed to the vision.',
  
  'catalyst-servant-lover': 'The Compassionate Builder is driven by a powerful combination of transformative vision, practical action, and deep empathy for human need. This archetype sees what is broken in the world, feels the pain it causes, and is compelled to physically build tangible solutions that address both the systemic issues and the human suffering they create. They embody the principle that true compassion requires both feeling deeply and acting decisively to create lasting change.\n\nThe integration of these three gifts creates a unique approach to addressing societal problems. The Catalyst identifies the root causes of suffering and injustice, the Lover feels deeply for those who are affected, and the Servant provides the practical skills and work ethic needed to build actual solutions. They are the ones who see homelessness and don\'t just feel bad about it or donate money—they research the systemic causes, feel the pain of those affected, and then personally get involved in building transitional housing programs.\n\nTheir contribution is characterized by solutions that are both systemically sound and deeply humane. They build organizations, programs, and initiatives that address root causes while treating people with dignity and care. The primary challenge they face is the emotional and physical toll of carrying both the vision for change and the practical responsibility for implementation while also bearing the emotional weight of those they serve. Learning to build sustainable systems and share the load with others is crucial for their long-term effectiveness.',
  
  'catalyst-host-enthusiast': 'The Generous Pioneer is a visionary who funds and celebrates revolutionary new ventures while inspiring others to invest in bold visions of the future. This archetype combines the Catalyst\'s drive for transformative change, the Host\'s ability to provide and multiply resources, and the Enthusiast\'s gift for building excitement and community around new initiatives. They are the ones who not only see what could be different but also provide the resources and create the celebratory culture needed to make revolutionary ideas reality.\n\nThe harmony of these gifts creates a powerful combination of vision, provision, and inspiration. The Catalyst identifies opportunities for breakthrough change, the Host provides the financial backing and resource management needed to launch new ventures, and the Enthusiast creates the excitement and community spirit that attracts others to invest—both financially and personally—in the vision. They are natural venture philanthropists and social entrepreneurs who understand that revolutionary change requires both adequate funding and passionate people.\n\nTheir leadership style is characterized by generous investment in new ideas and the ability to create infectious enthusiasm around innovative ventures. They excel at identifying promising startups, social enterprises, and revolutionary movements, then providing both the resources and the community support needed for success. The primary challenge they face is the Host\'s tendency toward controlling their investments combined with the Enthusiast\'s desire to be involved in every exciting new project. Learning to give generously while releasing control and to focus their enthusiasm strategically is key to their effectiveness.',
  
  'catalyst-host-lover': 'The Resourced Healer is driven by a powerful combination of transformative vision, generous provision, and deep compassion for human suffering. This archetype identifies the root causes of pain and brokenness in the world and then builds and funds the institutions necessary for healing and restoration. They understand that true healing requires both addressing systemic causes of suffering and providing the resources and care needed for individual restoration.\n\nThe integration of these three gifts creates a unique approach to addressing human need. The Catalyst provides the insight to see what is truly causing harm and what needs to change, the Host provides the resources and institutional framework needed to create lasting solutions, and the Lover ensures that all efforts are grounded in genuine care for human dignity and well-being. They are the ones who build hospitals, establish healing centers, and create endowments for programs that address both individual trauma and systemic injustice.\n\nTheir contribution is characterized by comprehensive approaches to healing that address both immediate needs and root causes. They build institutions that are both well-funded and deeply compassionate, creating environments where true restoration can take place. The primary challenge they face is the emotional toll of seeing clearly the depth of human suffering while bearing the responsibility for building adequate responses. They must learn to balance their deep empathy with the strategic thinking required for institutional leadership, ensuring that their compassion leads to effective action rather than overwhelming emotion.',
  
  'catalyst-enthusiast-lover': 'The Compassionate Agitator is a powerful advocate who challenges injustice through the lens of deep love and connection. This archetype combines the Enthusiast\'s ability to rally and inspire people, the Lover\'s profound empathy and care for human dignity, and the Catalyst\'s uncompromising drive to confront broken systems. They are driven by a passionate love for people that compels them to speak hard truths and challenge systems that cause harm, but they do so with a heart full of compassion rather than condemnation.\n\nThe dynamic tension within this archetype creates a unique form of advocacy. The Lover\'s deep empathy makes them acutely aware of human suffering and injustice, while the Catalyst provides the courage to speak truth to power and confront systems that perpetuate harm. The Enthusiast\'s gift for connection and inspiration enables them to rally others to the cause and build movements for change. Unlike harsh critics who alienate through condemnation, they challenge systems while simultaneously offering hope and building community among those working for change.\n\nThey excel as social justice advocates, community organizers, and leaders of movements for systemic change. Their unique contribution is the ability to confront injustice with a heart of love, making their message both challenging and hopeful. The primary challenge they face is emotional burnout from carrying the weight of others\' pain while simultaneously fighting against systems of injustice. They must learn to balance their passionate advocacy with self-care and sustainable practices that allow them to maintain their effectiveness over the long term.',
  
  'catalyst-host-servant': 'The Practical Revolutionary is a unique blend of transformative vision grounded in tangible action and wise resource stewardship. This archetype brings together the Servant\'s dedication to practical work, the Host\'s ability to provide and manage resources, and the Catalyst\'s drive for revolutionary change. They embody the principle that true revolution happens not through grand speeches, but through tireless work and the generous provision of practical resources to fuel systemic change.\n\nThe harmony of these gifts creates a powerful action-oriented approach to transformation. The Catalyst provides the vision for what needs to change, but instead of stopping at proclamation, the Servant immediately asks, "What work needs to be done to make this real?" while the Host asks, "What resources are needed to sustain this change?" This archetype represents revolution through provision and service rather than rhetoric and confrontation. They are the ones who don\'t just talk about helping the homeless; they build the shelter, stock it with supplies, and personally serve meals every week.\n\nTheir leadership style is characterized by leading through example and provision rather than position or persuasion. They inspire others not through eloquent speeches but through the integrity of their work and the generosity of their giving. The primary tension they navigate is between the Catalyst\'s urgency for immediate change and the Servant/Host combination\'s methodical approach to building sustainable systems. When balanced, they become powerful agents of lasting transformation who ensure that revolutionary ideals are backed by practical infrastructure and sustainable resources.',
  
  // Additional archetype descriptions with proper alphabetical keys
  'erudite-strategist-servant': 'The Master Craftsman is a powerful blend of intellectual depth, strategic planning, and meticulous execution. This archetype represents the fusion of the Erudite\'s commitment to thorough understanding, the Strategist\'s gift for comprehensive planning, and the Servant\'s dedication to excellent, hands-on work. They approach complex projects with both the mind of a scholar and the hands of a craftsperson, ensuring that every detail is both intellectually sound and practically executed with precision.\n\nThe integration of these three gifts creates a unique approach to tackling challenging endeavors. The Erudite provides the deep research and theoretical foundation, asking "Is this concept worthy of my intellectual energy and thoroughly understood?" The Strategist then architects the comprehensive plan, breaking down complex projects into manageable phases and systems. Finally, the Servant ensures that every element is executed with meticulous attention to detail and practical excellence. This combination produces work that is not only well-planned and intellectually rigorous but also beautifully crafted in its implementation.\n\nThey excel as project managers for complex initiatives, master craftspeople, research directors, and leaders of teams tackling multifaceted challenges. Their unique contribution is the ability to blend theoretical understanding with practical mastery, creating solutions that are both innovative and executable. The primary challenge they face is the potential for perfectionism and over-analysis, where the desire for intellectual completeness and practical perfection can lead to paralysis or excessive delays. Learning to balance excellence with efficiency and to delegate appropriately is crucial for their effectiveness.',
  
  'erudite-host-servant': 'The Faithful Steward is dedicated to managing and multiplying resources with profound diligence, wisdom, and meticulous attention to detail. This archetype combines the Servant\'s commitment to excellent work and practical action, the Host\'s ability to generate and steward resources, and the Erudite\'s intellectual rigor and analytical thinking. They approach resource management as both a practical discipline and an intellectual pursuit, ensuring that every decision is both well-researched and carefully executed.\n\nThe integration of these gifts creates a powerful approach to stewardship. The Servant provides the work ethic and attention to detail needed for excellent resource management, ensuring that nothing is wasted and everything is handled with care. The Host provides the insight into resource multiplication and strategic allocation, understanding how to make resources grow and serve their intended purposes. The Erudite adds the analytical framework and research discipline needed to make informed decisions and understand the broader implications of resource management choices.\n\nThey excel as financial managers, operations directors, research administrators, and leaders of organizations that require both careful resource stewardship and intellectual depth. Their unique contribution is the ability to manage resources with both practical excellence and intellectual rigor. The primary challenge they face is the potential for over-analysis and perfectionism, where the desire to thoroughly understand and perfectly execute can lead to delays or missed opportunities. Learning to balance thoroughness with timely action is crucial for their effectiveness.'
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
  const [isOpen, setIsOpen] = useState(true)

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
        // Extract archetype name from description (format: "The Name is...")
        const archetypeName = archetypeDescription.split(' is ')[0] || 'Unknown Archetype'
        setTopArchetype({
          name: archetypeName,
          description: archetypeDescription
        })
      } else {
        // Create fallback archetype description for undefined combinations
        const topThreeGiftNames = topThreeGifts.map(key => giftDetails[key as keyof typeof giftDetails]?.name || key)
        const fallbackName = `The ${topThreeGiftNames.join(' - ')} Combination`
        const fallbackDescription = `Your unique personality archetype combines the strengths of ${topThreeGiftNames.join(', ')}. This is a distinctive combination that reflects your individual motivational design.

Your top three gifts are:
• **${topThreeGiftNames[0]}** - Your primary motivational gift
• **${topThreeGiftNames[1]}** - Your secondary strength  
• **${topThreeGiftNames[2]}** - Your third core gift

While we don't have a specific archetype description for this exact combination, your unique blend of these three gifts creates a powerful and distinctive personality profile. Each of these gifts brings specific strengths, perspectives, and approaches to life and relationships.

We encourage you to explore each of your top three gifts individually to understand how they work together in your unique design.`
        
        setTopArchetype({
          name: fallbackName,
          description: fallbackDescription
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
          <p className="text-lg text-gray-700">Calculating your results...</p>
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
              Your Motivational Profile
            </h1>
            <p className="text-xl text-gray-700">
              Your unique God-given design revealed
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
                Your Personality Archetype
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
