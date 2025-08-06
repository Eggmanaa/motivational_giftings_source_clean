

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Compass, Eye, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Strategist',
  subtitle: 'The Gift of Leadership',
  nextGift: { name: 'The Lover', path: '/lover' },
  prevGift: { name: 'The Host', path: '/host' },
  logoPath: '/The Strategist The Gift of Leadership Logo.png',
  colors: {
    primary: 'bg-gray-500',
    secondary: 'bg-gray-600',
    accent: 'bg-gray-700',
    light: 'bg-gray-50',
    text: 'text-gray-900',
    gradient: 'from-gray-500 to-gray-700'
  },
  metaphor: {
    title: 'The Ship\'s Helm',
    description: 'The ship\'s helm represents the steady, purposeful guidance that keeps an organization moving toward its destination despite changing winds and currents. Like a skilled helmsman who reads both the immediate conditions and the distant horizon, those with the gift of leadership navigate toward long-term vision while managing present realities.',
    icon: Compass
  },
  profileSummary: 'The Strategist carries a divine capacity to see future possibilities and architect the systems required to make them reality. They are natural visionaries and systematic builders, driven by the ability to envision what could be and the determination to create the pathways to achieve it.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to lead, do it diligently."',
    'Proverbs 27:14 - "Where there is no vision, the people perish."'
  ],
  descriptiveWords: ['Decisive', 'Goal-oriented', 'Authoritative', 'Systematic', 'Developmental', 'Architectural'],
  coreFramework: {
    question: 'Where are we going, and what is the best way to get there?',
    questionDescription: 'The Strategist instinctively thinks in terms of vision and systems. They naturally evaluate situations based on their alignment with long-term objectives and the systematic steps required to achieve them.',
    energizer: 'Vision Clarity',
    energizerDescription: 'Strategists are energized by clear, compelling visions of the future and the opportunity to build systems that make those visions reality. They thrive when working toward meaningful, long-term goals.',
    drive: 'Strategic Direction',
    driveDescription: 'They are compelled to create clear direction and systematic pathways toward meaningful goals. Their greatest satisfaction comes from seeing well-designed systems successfully achieve their intended outcomes.'
  },
  strengths: [
    {
      title: 'Visionary Thinking',
      description: 'They possess an exceptional ability to envision future possibilities and see the big picture in ways that others cannot.'
    },
    {
      title: 'Systems Architecture',
      description: 'They excel at designing and implementing systematic approaches that turn visions into achievable, step-by-step realities.'
    },
    {
      title: 'Strategic Decision-Making',
      description: 'They have a natural ability to make decisions that align with long-term objectives rather than just addressing immediate concerns.'
    },
    {
      title: 'Development of Others',
      description: 'They are gifted at recognizing potential in others and creating opportunities for people to grow and contribute to larger objectives.'
    }
  ],
  challenges: [
    {
      title: 'Impatience with Details',
      description: 'Their focus on big-picture vision can sometimes lead them to overlook important details or become impatient with necessary but mundane tasks.'
    },
    {
      title: 'Tendency to Overwhelm Others',
      description: 'Their ambitious visions and systematic approaches can sometimes feel overwhelming or unrealistic to others who don\'t share their strategic perspective.'
    },
    {
      title: 'Difficulty with Immediate Needs',
      description: 'Their long-term focus can make it challenging for them to respond effectively to immediate, urgent needs that don\'t fit into their strategic plans.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'The Master Plan vs. Impulsive Revolution',
      description: 'The Strategist invests deeply in creating a comprehensive, long-term plan and demands diligence in its execution. This puts them in direct conflict with the Catalyst, who is wired to act on impulsive, revolutionary insights that can completely upend the Strategist\'s carefully laid plans.'
    },
    { 
      gift: 'Servant of All', 
      conflict: 'The Grand Plan vs. Immediate Needs',
      description: 'The Strategist\'s eyes are fixed on the five-year vision. This can clash with the Servant, whose focus is on the immediate, practical needs of the day-to-day operation. The Strategist may see the Servant\'s concerns as minor distractions, while the Servant may see the Strategist as disconnected from the real work that keeps the organization functioning.'
    },
    { 
      gift: 'Erudite', 
      conflict: 'Decisive Action vs. Comprehensive Analysis',
      description: 'To maintain momentum, the Strategist is gifted at making timely, decisive judgments, often with incomplete information. This creates friction with the Erudite, who needs to achieve a comprehensive analysis before feeling comfortable with a decision, a process that can feel like a critical delay to the goal-oriented Strategist.'
    },
    { 
      gift: 'Enthusiast', 
      conflict: 'The Fixed Agenda vs. Spontaneous Connection',
      description: 'The Strategist views a meeting as a tool to achieve a specific set of objectives within a given timeframe. This frequently conflicts with the Enthusiast, who sees the meeting as an opportunity for spontaneous connection and team-building, which the Strategist can view as being off-topic and inefficient.'
    },
    { 
      gift: 'Host', 
      conflict: 'Visionary Spending vs. Financial Prudence',
      description: 'The Strategist is often willing to make significant financial investments or even take on debt to achieve a critical part of their long-range vision. This can be a point of contention with the more prudent Host, who is focused on managing resources wisely and ensuring long-term financial stability.'
    },
    { 
      gift: 'Lover', 
      conflict: 'The Plan\'s Progress vs. People\'s Feelings',
      description: 'The Strategist\'s primary metric for success is measurable progress toward the goal. This can clash with the Lover, whose primary concern is the emotional well-being of the team. The Strategist can become impatient when the need to process people\'s feelings is seen as delaying the plan\'s progress.'
    }
  ],
  leadershipStyle: {
    title: 'Visionary Architect',
    description: 'Leadership-oriented leaders guide through strategic vision and systematic development.',
    characteristics: ['Vision Casting', 'Strategic Planning', 'Systems Development', 'People Development', 'Long-term Focus']
  },
  interactions: [
    'Respect their need to understand how immediate tasks fit into the bigger picture.',
    'Support their long-term thinking and don\'t pressure them for quick fixes to complex problems.',
    'Help them communicate their vision in ways that others can understand and embrace.',
    'Appreciate their commitment to systematic development and sustainable growth.'
  ],
  archetypes: [
    {
      name: 'The Apex Visionary (Catalyst, Erudite, Strategist)',
      description: 'The Apex Visionary is the ultimate architect of transformation. This individual embodies a powerful and often intimidating fusion of revolutionary insight, intellectual rigor, and strategic execution. They are not content to merely challenge the status quo (Catalyst); they must first deconstruct it with exhaustive research to prove its flaws (Erudite), and then design a comprehensive, long-range, and brilliant plan to replace it (Strategist). Their personality is marked by an intense, almost sacred drive to create systems, movements, and institutions that are not just effective, but are built on a foundation of unimpeachable truth and logic. They are the person who can see the fatal flaw in a century-old tradition, spend a year in the archives proving their case, and emerge with a ten-year plan for a new, superior model.\n\nThe inner world of the Apex Visionary is a constant, high-stakes negotiation between three powerful core questions. The Catalyst\'s drive asks, "What is the truth that will unlock transformation here?" This intuitive spark is immediately handed off to the Erudite, who rigorously vets it by asking, "Is this concept intellectually sound and worthy of my energy?" Only when a truth has been thoroughly validated can the Strategist engage with its core question: "Where are we going, and what is the absolute best way to get there?" This internal process makes them deliberate and incredibly thorough. They cannot act without a clear "why," a validated "what," and a brilliant "how."\n\nThis potent combination makes them natural founders of universities, think tanks, and revolutionary movements. They lead not through personal charisma but through the undeniable power of their vision and the clarity of their plan. However, their greatest challenge lies in the gap between their grand designs and the messy reality of human emotion. Their combined tendency toward the Catalyst\'s harsh judgment, the Erudite\'s intellectual pride, and the Strategist\'s focus on the plan over people can make them seem aloof, impatient, or disconnected. Their life\'s journey is to learn to temper their powerful vision with grace, recognizing that the most brilliant plan is useless if it fails to win the hearts of the people it is meant to serve.'
    },
    {
      name: 'The Visionary Implementer (Catalyst, Strategist, Servant)',
      description: 'The Visionary Implementer is a force of pragmatic revolution. This individual marries the Catalyst\'s disruptive, game-changing vision with the Strategist\'s architectural mind for planning and the Servant\'s relentless, hands-on work ethic. They are the ultimate "why" and "how" person, but with a crucial addition: the "now." They don\'t just see the future and draw the blueprint; they are the first to pick up a hammer and start building it. Their personality is a dynamic blend of go-getting adventurousness, systematic goal-orientation, and conscientious dependability.\n\nThis combination creates a powerful cycle of innovation and execution. The Catalyst provides the breakthrough idea—the "what if" that shatters existing paradigms. The Strategist immediately begins to architect the system, asking "What\'s the best way to get there?" and breaking the vision down into a logical sequence of goals and milestones. But where some visionaries might stop, the Servant\'s influence kicks in, asking the vital question, "What needs to be done today?" This grounds the entire enterprise in immediate, tangible action. They are the "Visionary Architect" who is also the "Master Implementer," ensuring that the grand plan doesn\'t just stay on a whiteboard.\n\nThese individuals are exceptional start-up founders, project managers for innovative initiatives, and turn-around specialists. They thrive in environments that require both radical new thinking and disciplined execution. The central tension they navigate is between the Catalyst\'s desire for "impulsive revolution" and the Servant\'s need for "orderly process." The Strategist gift often acts as the mediator, channeling the revolutionary energy into a structured, actionable plan that the Servant can execute with excellence. Their greatest challenge is impatience. The combined speed of the Catalyst and the goal-focus of the Strategist can make them frustrated with anyone who can\'t keep up, potentially leading them to devalue the contributions of others. Learning to build and empower a team, rather than trying to do it all themselves, is their key to scalable success.'
    },
    {
      name: 'The Resourced Revolutionary (Catalyst, Strategist, Host)',
      description: 'The Resourced Revolutionary is a kingdom builder in the truest sense. This archetype possesses the Catalyst\'s bold, world-changing vision, the Strategist\'s genius for long-range planning, and the Host\'s ability to generate and steward the resources necessary to fund the revolution. They think in terms of decades and generations, architecting and financing large-scale movements that aim to transform society. They don\'t just have an idea; they have a business plan, a fundraising strategy, and the vision to build an endowment that will outlive them.\n\nThe synergy between these three gifts is exceptionally powerful. The Catalyst identifies the broken system and envisions a new reality. The Strategist designs the institution—the university, the foundation, the social enterprise—that will bring that new reality into being. Then, the Host provides the fuel for the engine, expertly multiplying resources and making prudent investments to ensure the vision is not only launched but sustained for the long haul. This archetype resolves the inherent conflict between the Catalyst\'s "bold risk" and the Host\'s "wise stewardship." The Strategist\'s influence allows them to take calculated, visionary risks that are backed by a sound, long-term financial plan, satisfying both the desire for revolution and the need for prudence.\n\nThey are the founders of major philanthropic foundations, the builders of enduring ministries, and the social entrepreneurs who create for-profit companies to fund non-profit work. Their leadership is characterized by a rare combination of moral courage and financial acumen. The core challenge for the Resourced Revolutionary lies in the temptation to believe that resources alone can solve problems. They must constantly guard against the Host\'s tendency to micromanage their investments and the Strategist\'s focus on the plan over people. Their highest calling is to remember that their greatest resource is not their money, but the people their vision is meant to empower. They succeed when they build not just institutions, but communities.'
    },
    {
      name: 'The Galvanizing Leader (Catalyst, Strategist, Enthusiast)',
      description: 'The Galvanizing Leader is a potent combination of vision, strategy, and inspiration. This individual blends the Catalyst\'s disruptive truth-telling, the Strategist\'s clear-eyed planning, and the Enthusiast\'s magnetic ability to rally people around a cause. They are uniquely capable of seeing what needs to change, architecting the plan to get there, and inspiring a loyal team to join them on the adventure with passion and commitment. They are the leader who can deliver hard news about the company\'s challenges in one breath and, in the next, paint such a compelling picture of the future that the team leaves the meeting more energized than ever.\n\nThis archetype\'s power lies in its ability to manage and merge seemingly contradictory energies. The Catalyst\'s drive for transformation provides the "why." The Strategist\'s architectural mind provides the "how." And the Enthusiast\'s relational gift provides the "who"—the motivated, aligned team that will make it all happen. They are a "Visionary Architect" and an "Inspirational Leader" rolled into one. This blend allows them to answer the core questions of a diverse team: they provide the clear direction a Strategist needs, the authentic mission a Catalyst craves, and the sense of shared purpose and connection an Enthusiast thrives on.\n\nThey excel as CEOs, political leaders, and heads of movements. They don\'t just manage; they mobilize. The central tension they must navigate is between the Catalyst\'s uncompromising directness and the Enthusiast\'s desire for positive harmony. If unbalanced, they can either become too harsh, alienating their team, or too focused on being liked, watering down the necessary hard truths. When they find the sweet spot, they lead with what could be called "inspirational honesty." Their greatest pitfall is the combined drive of all three gifts for forward momentum, which can lead to burnout for both themselves and their teams. Learning to build rhythms of rest and celebration into their strategic plans is crucial for sustaining the very passion that makes them so effective.'
    },
    {
      name: 'The Protective Visionary (Catalyst, Strategist, Lover)',
      description: 'The Protective Visionary is a leader who weds transformative vision with a shepherd\'s heart. This archetype carries the Catalyst\'s passion to challenge brokenness and the Strategist\'s clarity to build a better future, but both of these powerful drives are deeply tempered by the Lover\'s profound compassion for people. They are compelled to lead others toward a new destination, but they are unwilling to sacrifice the well-being of the flock for the sake of the journey. Their leadership is marked by a rare combination of decisive courage and gentle care.\n\nThis blend creates a leader who holds two critical questions in constant, sacred tension: the Strategist\'s "Where are we going, and what\'s the best way to get there?" and the Lover\'s "Is this a safe place for the heart?" The Catalyst\'s drive for transformation provides the energy and urgency, but the Lover\'s influence ensures that the pace and process honor human dignity. They are compelled to create change, but not at the expense of breaking people. This makes them exceptional leaders during times of organizational transition, merger, or crisis, where both bold leadership and pastoral care are required.\n\nThey are the "Wise Shepherd" and the "Compassionate Strategist" combined. They excel as senior pastors, non-profit directors, and leaders of teams facing difficult circumstances. Their unique gift is the ability to lead with both clarity and compassion, providing direction without abandoning empathy. The primary challenge for the Protective Visionary is the potential for decision paralysis. The Lover\'s concern for everyone\'s well-being can conflict with the Catalyst\'s urgency for change, creating an internal gridlock where they struggle to act decisively. Learning to make hard decisions while maintaining a shepherd\'s heart—to be both tender and tough—is their lifelong journey. Their greatest strength becomes their greatest weakness when their desire to protect everyone prevents them from making the difficult but necessary choices that leadership requires.'
    },
    {
      name: 'The Master Craftsman (Erudite, Strategist, Servant)',
      description: 'The Master Craftsman is a powerful blend of intellectual depth, strategic planning, and meticulous execution. This archetype represents the fusion of the Erudite\'s commitment to thorough understanding, the Strategist\'s gift for comprehensive planning, and the Servant\'s dedication to excellent, hands-on work. They approach complex projects with both the mind of a scholar and the hands of a craftsperson, ensuring that every detail is both intellectually sound and practically executed with precision.\n\nThe integration of these three gifts creates a unique approach to tackling challenging endeavors. The Erudite provides the deep research and theoretical foundation, asking "Is this concept worthy of my intellectual energy and thoroughly understood?" The Strategist then architects the comprehensive plan, breaking down complex projects into manageable phases and systems. Finally, the Servant ensures that every element is executed with meticulous attention to detail and practical excellence. This combination produces work that is not only well-planned and intellectually rigorous but also beautifully crafted in its implementation.\n\nThey excel as project managers for complex initiatives, master craftspeople, research directors, and leaders of teams tackling multifaceted challenges. Their unique contribution is the ability to blend theoretical understanding with practical mastery, creating solutions that are both innovative and executable. The primary challenge they face is the potential for perfectionism and over-analysis, where the desire for intellectual completeness and practical perfection can lead to paralysis or excessive delays. Learning to balance excellence with efficiency and to delegate appropriately is crucial for their effectiveness.'
    },
    {
      name: 'The Prudent Architect (Erudite, Strategist, Host)',
      description: 'The Prudent Architect is a builder of enduring, well-resourced institutions based on deep research and sound strategic planning. This archetype combines the Erudite\'s commitment to thorough understanding and intellectual rigor, the Strategist\'s gift for comprehensive long-term planning, and the Host\'s ability to generate and steward resources wisely. They create institutions and systems that are not only intellectually sound and strategically designed but also financially sustainable and resource-rich.\n\nThe synergy of these gifts creates a powerful approach to institutional building. The Erudite provides the research foundation and intellectual framework, ensuring that every initiative is built on solid theoretical ground and thoroughly understood principles. The Strategist architects the long-term plan, designing systems and structures that can grow and adapt over time. The Host provides the resource management and financial stewardship needed to ensure sustainability and growth. Together, they create institutions that are built to last and equipped to thrive.\n\nThey excel as founders of educational institutions, research organizations, foundations, and other enduring enterprises that require both intellectual depth and financial wisdom. Their unique contribution is the ability to build institutions that combine scholarly excellence with practical sustainability. The primary challenge they face is the tendency toward over-planning and resource hoarding, where the desire for perfect preparation and financial security can delay action or prevent risk-taking. Learning to balance prudence with appropriate risk-taking and to act decisively when adequate preparation has been achieved is key to their effectiveness.'
    },
    {
      name: 'The Engaging Mentor (Erudite, Strategist, Enthusiast)',
      description: 'The Engaging Mentor is a developer of people who combines clear, strategic guidance with inspiring, motivational coaching. This archetype blends the Erudite\'s deep understanding and teaching ability, the Strategist\'s gift for creating clear pathways to goals, and the Enthusiast\'s talent for inspiring and encouraging others. They are uniquely equipped to help people grow by providing both the intellectual framework and the emotional support needed for development.\n\nThe integration of these gifts creates a powerful mentoring style. The Erudite provides the knowledge base and teaching framework needed to help others understand complex concepts and develop competencies. The Strategist creates clear development plans and pathways, breaking down growth goals into achievable steps. The Enthusiast provides the relational warmth and encouragement that makes the learning process enjoyable and sustainable. Together, they create an environment where people can grow both intellectually and personally.\n\nThey excel as executive coaches, professors, training directors, and leaders of development programs. Their unique contribution is the ability to combine rigorous instruction with inspiring motivation, making learning both substantive and enjoyable. The primary challenge they face is the potential for becoming too invested in others\' success, where their desire to see people grow can lead to over-involvement or taking responsibility for others\' progress. Learning to provide excellent guidance while allowing others to take ownership of their development is crucial for both their effectiveness and their emotional well-being.'
    },
    {
      name: 'The Wise Shepherd (Erudite, Strategist, Lover)',
      description: 'The Wise Shepherd is a leader who combines profound wisdom and clear planning with deep, pastoral care for their team. This archetype integrates the Erudite\'s commitment to understanding and wisdom, the Strategist\'s gift for clear direction and planning, and the Lover\'s profound empathy and care for people\'s well-being. They lead with both intellectual depth and emotional intelligence, providing direction that is both strategically sound and humanely delivered.\n\nThe harmony of these gifts creates a leadership style that is both effective and caring. The Erudite provides the wisdom and understanding needed to make sound decisions and provide valuable guidance. The Strategist creates clear plans and direction, ensuring that the team knows where they\'re going and how to get there. The Lover ensures that all leadership decisions consider the impact on people\'s hearts and well-being, creating an environment where people feel both directed and cared for.\n\nThey excel as senior pastors, non-profit directors, department heads, and leaders of teams that require both clear direction and careful attention to people\'s needs. Their unique contribution is the ability to lead with both wisdom and compassion, providing guidance that is both strategically sound and emotionally intelligent. The primary challenge they face is the potential for decision paralysis when the Lover\'s concern for people\'s feelings conflicts with the need to make difficult but necessary decisions. Learning to make tough choices while maintaining care and compassion is their ongoing leadership challenge.'
    },
    {
      name: 'The Master Provider (Servant, Host, Strategist)',
      description: 'The Master Provider is dedicated to building and managing the operational systems that provide for a community\'s long-term practical needs. This archetype combines the Servant\'s commitment to practical work and meeting tangible needs, the Host\'s ability to generate and steward resources, and the Strategist\'s gift for long-term planning and systems thinking. They ensure that the practical infrastructure exists to support sustained community flourishing.\n\nThe integration of these gifts creates a powerful approach to organizational support and sustainability. The Servant provides the practical work ethic and attention to meeting real needs, ensuring that nothing essential is overlooked. The Host contributes the resource generation and stewardship skills needed to ensure adequate provision and wise allocation. The Strategist adds the long-term vision and systems thinking that ensures sustainability and growth over time. Together, they create the backbone of organizational health and longevity.\n\nThey excel as operations directors, facility managers, resource coordinators, and leaders of support systems within larger organizations. Their unique contribution is the ability to ensure that practical needs are met not just today but sustainably over the long term. The primary challenge they face is the tendency to become so focused on systems and efficiency that they lose sight of the people the systems are meant to serve. Learning to balance systematic excellence with personal connection and flexibility is crucial for their effectiveness and the health of their organizations.'
    },
    {
      name: 'The Encouraging Shepherd (Enthusiast, Lover, Strategist)',
      description: 'The Encouraging Shepherd leads teams toward goals by fostering a culture of profound psychological safety, connection, and inspiration. This archetype combines the Enthusiast\'s gift for building positive relationships and motivating others, the Lover\'s deep empathy and care for people\'s emotional well-being, and the Strategist\'s ability to create clear direction and pathways to success. They create environments where people feel both supported and directed toward meaningful goals.\n\nThe harmony of these gifts creates a unique leadership style that prioritizes both people and progress. The Enthusiast provides the relational energy and positive motivation that makes people want to engage and contribute. The Lover adds the emotional intelligence and care that ensures people feel safe and valued throughout the journey. The Strategist contributes the vision and planning that gives direction and meaning to the collective effort. Together, they create teams that are both high-performing and emotionally healthy.\n\nThey excel as team leaders, department heads, project managers, and leaders of groups that require both strong performance and high morale. Their unique contribution is the ability to achieve results while maintaining team unity and individual well-being. The primary challenge they face is the potential tension between the Strategist\'s drive for results and the Lover\'s concern for people\'s feelings, which can create internal conflict when tough decisions are required. Learning to make necessary decisions while maintaining care and support for team members is their ongoing leadership challenge.'
    },
    {
      name: 'The Inspirational Implementer (Strategist, Servant, Enthusiast)',
      description: 'The Inspirational Implementer leads teams to execute plans with excellence by fostering a positive, high-morale, and collaborative environment. This archetype combines the Strategist\'s gift for clear planning and direction, the Servant\'s commitment to practical work and execution, and the Enthusiast\'s ability to create positive team dynamics and motivation. They ensure that great plans become great results through excellent execution and team engagement.\n\nThe synergy of these gifts creates a powerful approach to project leadership and team management. The Strategist provides the clear vision and systematic planning that gives everyone direction and confidence in the path forward. The Servant adds the practical work ethic and attention to detail that ensures excellent execution. The Enthusiast contributes the relational skills and positive energy that keeps teams motivated and connected throughout challenging projects. Together, they create an environment where difficult work becomes an enjoyable team adventure.\n\nThey excel as project managers, team leaders, implementation specialists, and leaders of groups tasked with executing complex plans. Their unique contribution is the ability to translate strategic plans into completed projects while maintaining high team morale and excellent quality. The primary challenge they face is the potential for taking on too much responsibility for both the work and the team\'s emotional state, leading to burnout or micromanagement. Learning to delegate effectively while maintaining their supportive leadership style is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Protective Architect (Strategist, Servant, Lover)',
      description: 'The Protective Architect builds great things while ensuring the process is practical, excellent, and deeply humane. This archetype combines the Strategist\'s gift for long-term planning and vision, the Servant\'s commitment to practical work and excellence, and the Lover\'s deep care for people\'s well-being and dignity. They create systems and projects that are not only well-designed and excellently executed but also considerate of human needs and feelings.\n\nThe integration of these gifts creates a unique approach to building and development that prioritizes both results and relationships. The Strategist provides the vision and planning that ensures projects serve long-term purposes and are well-designed. The Servant adds the practical skills and work ethic needed for excellent execution and attention to detail. The Lover ensures that throughout the process, people are treated with dignity and care, and that the final result serves human flourishing. Together, they build things that are both excellent and humane.\n\nThey excel as construction managers, program directors, development specialists, and leaders of projects that significantly impact people\'s lives. Their unique contribution is the ability to create excellent results while maintaining care for everyone involved in the process. The primary challenge they face is the potential tension between the Strategist\'s drive for efficiency and the Lover\'s concern for people\'s comfort, which can slow progress or create internal conflict. Learning to balance excellence with empathy and efficiency with care is their ongoing challenge.'
    },
    {
      name: 'The Kingdom Cultivator (Strategist, Host, Enthusiast)',
      description: 'The Kingdom Cultivator builds and grows organizations by aligning a compelling vision, strategic resources, and an inspired culture. This archetype combines the Strategist\'s gift for vision and planning, the Host\'s ability to generate and steward resources, and the Enthusiast\'s talent for creating positive culture and inspiring others. They create organizations that are not only well-planned and well-funded but also energizing and inspiring places to work and engage.\n\nThe synergy of these gifts creates a powerful approach to organizational development and growth. The Strategist provides the vision and systematic planning that gives the organization clear direction and sustainable structure. The Host contributes the resource generation and stewardship that ensures adequate funding and wise allocation. The Enthusiast adds the cultural leadership and inspirational energy that makes the organization an attractive place for talented people to contribute. Together, they create organizations that grow both in impact and in the quality of community they provide.\n\nThey excel as organizational founders, executive directors, development leaders, and heads of growing institutions. Their unique contribution is the ability to build organizations that are simultaneously effective, sustainable, and inspiring. The primary challenge they face is the tendency to focus so much on growth and vision that they lose touch with the day-to-day operational needs or individual concerns of people within the organization. Learning to balance visionary leadership with operational attention and individual care is crucial for their long-term success.'
    },
    {
      name: 'The Benevolent Leader (Strategist, Host, Lover)',
      description: 'The Benevolent Leader leads with a clear vision for success while generously providing for and protecting the people on the journey. This archetype combines the Strategist\'s gift for vision and direction, the Host\'s ability to provide resources and support, and the Lover\'s deep care for people\'s well-being and protection. They create leadership environments where people feel both directed toward meaningful goals and cared for as individuals.\n\nThe harmony of these gifts creates a leadership style that is both effective and nurturing. The Strategist provides the vision and planning that gives people confidence in the direction and meaning of their work. The Host contributes the resources and provision that ensure people have what they need to succeed and feel supported. The Lover adds the emotional intelligence and care that ensures people feel valued and protected throughout the journey. Together, they create organizations where people thrive both professionally and personally.\n\nThey excel as senior leaders, executive directors, department heads, and leaders of organizations where both results and relationships matter. Their unique contribution is the ability to achieve significant results while maintaining high levels of care and support for team members. The primary challenge they face is the potential for the Lover\'s desire to protect everyone from difficulty to conflict with the Strategist\'s need to make tough decisions for long-term success. Learning to balance protection with appropriate challenge and individual care with organizational needs is their ongoing leadership development.'
    }
  ],
  commission: 'Proverbs 29:18: "Where there is no vision, the people perish; but blessed is he who keeps the law."'
}

export default function StrategistPage() {
  return <GiftLayout gift={giftData} />
}
