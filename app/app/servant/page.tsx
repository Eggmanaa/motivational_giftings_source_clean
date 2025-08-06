

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Wrench, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Servant of All',
  subtitle: 'The Gift of Service',
  nextGift: { name: 'The Erudite', path: '/erudite' },
  prevGift: { name: 'The Catalyst', path: '/catalyst' },
  logoPath: '/The Servant of All The Gift of Service Logo.png',
  colors: {
    primary: 'bg-yellow-500',
    secondary: 'bg-yellow-600',
    accent: 'bg-yellow-700',
    light: 'bg-yellow-50',
    text: 'text-yellow-900',
    gradient: 'from-yellow-500 to-yellow-700'
  },
  metaphor: {
    title: 'The Harvester',
    description: 'The harvester represents the tireless, systematic work of gathering what has been planted. Like a combine harvester moving through fields with precision and endurance, those with the gift of service work with methodical excellence to meet practical needs and ensure nothing valuable is wasted.',
    icon: Wrench
  },
  profileSummary: 'The Servant of All possesses a divine compulsion to meet practical needs through tangible action and faithful work. They are the backbone of any organization, driven not by recognition but by the deep satisfaction of seeing tasks completed with excellence and people genuinely helped.',
  foundationalVerses: [
    'Romans 12:7 - "If it is serving, then serve; if it is teaching, then teach."',
    'Galatians 5:13 - "Serve one another humbly in love."'
  ],
  descriptiveWords: ['Industrious', 'Hands-on', 'Consistent', 'Meticulous', 'Supportive', 'Conscientious'],
  coreFramework: {
    question: 'What needs to be done, and who is doing it?',
    questionDescription: 'The Servant of All instinctively scans for unmet practical needs and takes responsibility for ensuring they are addressed. They naturally think in terms of tasks, processes, and the step-by-step work required to serve others effectively.',
    energizer: 'Diligent Work Ethic',
    energizerDescription: 'Servants are energized by being around others who share their commitment to hard work and excellence. They thrive in environments where quality work is valued and appreciated.',
    drive: 'Practical Service',
    driveDescription: 'They are compelled to meet tangible, practical needs through faithful work and reliable action. Their greatest joy comes from knowing their labor has genuinely helped someone in a meaningful way.'
  },
  strengths: [
    {
      title: 'Unwavering Dependability',
      description: 'They possess a rare level of reliability that others can count on. When they commit to something, it gets done with excellence and on time.'
    },
    {
      title: 'Excellence in Execution',
      description: 'They have a natural drive for quality and attention to detail that ensures work is not just completed but completed well.'
    },
    {
      title: 'Practical Problem-Solving',
      description: 'They excel at finding practical, effective solutions to real-world problems and implementing them efficiently.'
    },
    {
      title: 'Faithful Endurance',
      description: 'They possess the perseverance to stick with tasks through completion, even when the work is difficult or unrecognized.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Over-Commit',
      description: 'Their desire to help can lead them to take on more than they can handle, resulting in burnout and resentment.'
    },
    {
      title: 'Difficulty Saying No',
      description: 'They may struggle to set healthy boundaries and prioritize their own needs when others are asking for help.'
    },
    {
      title: 'Criticism of Others\' Work Standards',
      description: 'Their high standards for quality work can lead to frustration and criticism when others don\'t meet their expectations.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'Orderly Process vs. Abrupt Disruption',
      description: 'The Servant thrives on consistency and established procedures, which allow them to execute tasks with excellence. This puts them in direct conflict with the Catalyst, who is constantly trying to disrupt and revolutionize those very processes in the name of transformation. The Servant sees the Catalyst as a source of chaos, while the Catalyst sees the Servant as resistant to change.'
    },
    { 
      gift: 'Erudite', 
      conflict: 'Decisive Action vs. Prolonged Analysis',
      description: 'The Servant sees a practical need and is internally compelled to address it immediately. They can become deeply frustrated by the Erudite, who needs to prolong the process to think, research, and analyze the situation from every angle before taking any action. The Servant thinks, "Let\'s just get it done," while the Erudite thinks, "Let\'s be sure we fully understand it first."'
    },
    { 
      gift: 'Enthusiast', 
      conflict: 'Practical Tasks vs. Relational Focus',
      description: 'For the Servant, the primary goal is the successful completion of the task. This can clash with the Enthusiast, who often prioritizes building team morale and fostering relational connection over the work itself. The Servant may view the Enthusiast\'s focus on relationships as an inefficient distraction, while the Enthusiast may see the Servant as overly task-oriented and dismissive of the team\'s spirit.'
    },
    { 
      gift: 'Host', 
      conflict: 'Equitable Contribution vs. Lavish Provision',
      description: 'The Servant\'s core question is, "Are you doing your share?" They believe deeply in fairness and shared effort. This can create tension with the Host, who is wired for lavish, abundant provision and may step in to provide resources in a way that, to the Servant, feels like it lets others off the hook from contributing their own effort.'
    },
    { 
      gift: 'Strategist', 
      conflict: 'Immediate Needs vs. The Grand Plan',
      description: 'The Servant has an eagle eye for the immediate, practical needs required to keep an operation running smoothly. This conflicts with the Strategist, who is focused on the long-term, "big picture" vision and may view the Servant\'s focus on present details as a distraction from the ultimate goal.'
    },
    { 
      gift: 'Lover', 
      conflict: 'Tangible Help vs. Emotional Presence',
      description: 'The Servant expresses love and care by doing—by providing tangible, practical help. This can be misunderstood by the Lover, who expresses and receives love through empathetic presence and emotional connection. The Servant may feel their acts of service are unappreciated, while the Lover may feel the Servant is avoiding true emotional connection by staying busy with tasks.'
    }
  ],
  leadershipStyle: {
    title: 'Lead by Example',
    description: 'Service-oriented leaders inspire through their work ethic and commitment to excellence.',
    characteristics: ['Model Excellence', 'Practical Leadership', 'Servant Leadership', 'Task Management', 'Reliability']
  },
  interactions: [
    'Appreciate their behind-the-scenes work and acknowledge their contributions.',
    'Give them clear expectations and the resources they need to do excellent work.',
    'Don\'t take advantage of their willingness to help; respect their time and energy.',
    'Include them in planning so they understand how their work fits into the bigger picture.'
  ],
  archetypes: [
    {
      name: 'The Principled Reformer (Catalyst, Erudite, Servant)',
      description: 'The Principled Reformer is a potent blend of intellectual fire and humble, meticulous work. This individual carries the Catalyst\'s unyielding drive for truth and transformation, but this passion is disciplined by the Erudite\'s demand for accuracy and then given hands and feet by the Servant\'s compulsion for tangible action. They are not the revolutionary who merely shouts from the soapbox; they are the one who has already written the well-researched manifesto, and is now quietly organizing the supply lines, printing the pamphlets, and ensuring the work of change gets done with excellence. Their personality is a fascinating mix of visionary courage and conscientious diligence.\n\nThe harmony of these gifts resolves a key point of tension. The Erudite\'s inclination toward "prolonged analysis" and the Catalyst\'s "swift intuition" are brought into a productive rhythm by the Servant\'s grounding question: "What needs to be done, and who is doing it?" This forces their big ideas to become practical. They are compelled to test their theories in the real world, to see if their principles can withstand the friction of reality. This makes their reforms exceptionally robust and sustainable. They don\'t just deconstruct a broken system; they simultaneously build a better, more practical one in its place, often through their own tireless effort.\n\nTheir unique contribution is to embody principled change. They inspire others not through soaring rhetoric, but through the integrity of their work and the clarity of their thought. They are the investigative journalist who not only exposes corruption (Catalyst/Erudite) but also creates a non-profit to help the victims (Servant). Their challenge is a vulnerability to burnout and a martyrdom complex. The weight of knowing what\'s wrong (Catalyst), feeling the responsibility to research it fully (Erudite), and being compelled to do the work themselves (Servant) can be crushing. Learning to delegate and to trust others to share the load is critical for their long-term effectiveness.'
    },
    {
      name: 'The Visionary Implementer (Catalyst, Strategist, Servant)',
      description: 'The Visionary Implementer is a force of pragmatic revolution. This individual marries the Catalyst\'s disruptive, game-changing vision with the Strategist\'s architectural mind for planning and the Servant\'s relentless, hands-on work ethic. They are the ultimate "why" and "how" person, but with a crucial addition: the "now." They don\'t just see the future and draw the blueprint; they are the first to pick up a hammer and start building it. Their personality is a dynamic blend of go-getting adventurousness, systematic goal-orientation, and conscientious dependability.\n\nThis combination creates a powerful cycle of innovation and execution. The Catalyst provides the breakthrough idea—the "what if" that shatters existing paradigms. The Strategist immediately begins to architect the system, asking "What\'s the best way to get there?" and breaking the vision down into a logical sequence of goals and milestones. But where some visionaries might stop, the Servant\'s influence kicks in, asking the vital question, "What needs to be done today?" This grounds the entire enterprise in immediate, tangible action. They are the "Visionary Architect" who is also the "Master Implementer," ensuring that the grand plan doesn\'t just stay on a whiteboard.\n\nThese individuals are exceptional start-up founders, project managers for innovative initiatives, and turn-around specialists. They thrive in environments that require both radical new thinking and disciplined execution. The central tension they navigate is between the Catalyst\'s desire for "impulsive revolution" and the Servant\'s need for "orderly process." The Strategist gift often acts as the mediator, channeling the revolutionary energy into a structured, actionable plan that the Servant can execute with excellence. Their greatest challenge is impatience. The combined speed of the Catalyst and the goal-focus of the Strategist can make them frustrated with anyone who can\'t keep up, potentially leading them to devalue the contributions of others. Learning to build and empower a team, rather than trying to do it all themselves, is their key to scalable success.'
    },
    {
      name: 'The Master Craftsman (Erudite, Strategist, Servant)',
      description: 'The Master Craftsman is a powerful blend of intellectual depth, strategic planning, and meticulous execution. This archetype represents the fusion of the Erudite\'s commitment to thorough understanding, the Strategist\'s gift for comprehensive planning, and the Servant\'s dedication to excellent, hands-on work. They approach complex projects with both the mind of a scholar and the hands of a craftsperson, ensuring that every detail is both intellectually sound and practically executed with precision.\n\nThe integration of these three gifts creates a unique approach to tackling challenging endeavors. The Erudite provides the deep research and theoretical foundation, asking "Is this concept worthy of my intellectual energy and thoroughly understood?" The Strategist then architects the comprehensive plan, breaking down complex projects into manageable phases and systems. Finally, the Servant ensures that every element is executed with meticulous attention to detail and practical excellence. This combination produces work that is not only well-planned and intellectually rigorous but also beautifully crafted in its implementation.\n\nThey excel as project managers for complex initiatives, master craftspeople, research directors, and leaders of teams tackling multifaceted challenges. Their unique contribution is the ability to blend theoretical understanding with practical mastery, creating solutions that are both innovative and executable. The primary challenge they face is the potential for perfectionism and over-analysis, where the desire for intellectual completeness and practical perfection can lead to paralysis or excessive delays. Learning to balance excellence with efficiency and to delegate appropriately is crucial for their effectiveness.'
    },
    {
      name: 'The Practical Revolutionary (Servant, Host, Catalyst)',
      description: 'The Practical Revolutionary is a unique blend of transformative vision grounded in tangible action and wise resource stewardship. This archetype brings together the Servant\'s dedication to practical work, the Host\'s ability to provide and manage resources, and the Catalyst\'s drive for revolutionary change. They embody the principle that true revolution happens not through grand speeches, but through tireless work and the generous provision of practical resources to fuel systemic change.\n\nThe harmony of these gifts creates a powerful action-oriented approach to transformation. The Catalyst provides the vision for what needs to change, but instead of stopping at proclamation, the Servant immediately asks, "What work needs to be done to make this real?" while the Host asks, "What resources are needed to sustain this change?" This archetype represents revolution through provision and service rather than rhetoric and confrontation. They are the ones who don\'t just talk about helping the homeless; they build the shelter, stock it with supplies, and personally serve meals every week.\n\nTheir leadership style is characterized by leading through example and provision rather than position or persuasion. They inspire others not through eloquent speeches but through the integrity of their work and the generosity of their giving. The primary tension they navigate is between the Catalyst\'s urgency for immediate change and the Servant/Host combination\'s methodical approach to building sustainable systems. When balanced, they become powerful agents of lasting transformation who ensure that revolutionary ideals are backed by practical infrastructure and sustainable resources.'
    },
    {
      name: 'The Faithful Steward (Servant, Host, Erudite)',
      description: 'The Faithful Steward is dedicated to managing and multiplying resources with profound diligence, wisdom, and meticulous attention to detail. This archetype combines the Servant\'s commitment to excellent work and practical action, the Host\'s ability to generate and steward resources, and the Erudite\'s intellectual rigor and analytical thinking. They approach resource management as both a practical discipline and an intellectual pursuit, ensuring that every decision is both well-researched and carefully executed.\n\nThe integration of these gifts creates a powerful approach to stewardship. The Servant provides the work ethic and attention to detail needed for excellent resource management, ensuring that nothing is wasted and everything is handled with care. The Host provides the insight into resource multiplication and strategic allocation, understanding how to make resources grow and serve their intended purposes. The Erudite adds the analytical framework and research discipline needed to make informed decisions and understand the broader implications of resource management choices.\n\nThey excel as financial managers, operations directors, research administrators, and leaders of organizations that require both careful resource stewardship and intellectual depth. Their unique contribution is the ability to manage resources with both practical excellence and intellectual rigor. The primary challenge they face is the potential for over-analysis and perfectionism, where the desire to thoroughly understand and perfectly execute can lead to delays or missed opportunities. Learning to balance thoroughness with timely action is crucial for their effectiveness.'
    },
    {
      name: 'The Joyful Benefactor (Servant, Host, Enthusiast)',
      description: 'The Joyful Benefactor creates a culture of celebration and community through tireless service and lavish hospitality. This archetype combines the Servant\'s commitment to practical work and meeting needs, the Host\'s ability to provide resources and create generous environments, and the Enthusiast\'s gift for building positive relationships and creating joyful experiences. They excel at creating environments where people feel both practically cared for and emotionally celebrated.\n\nThe synergy of these gifts creates a unique approach to service and hospitality. The Servant provides the practical work and attention to detail needed to ensure that events and experiences are well-organized and that people\'s needs are genuinely met. The Host contributes the resources and generosity that make experiences truly special and memorable. The Enthusiast adds the relational warmth and celebratory spirit that transforms practical service into joyful community experiences.\n\nThey excel as event coordinators, hospitality directors, community organizers, and leaders of programs that combine practical service with community building. Their unique contribution is the ability to serve others in ways that are both practically helpful and emotionally uplifting. The primary challenge they face is the potential for exhaustion from trying to meet both the practical and emotional needs of everyone around them. Learning to delegate and to accept help from others while maintaining their generous spirit is crucial for their sustainability.'
    },
    {
      name: 'The Master Provider (Servant, Host, Strategist)',
      description: 'The Master Provider is dedicated to building and managing the operational systems that provide for a community\'s long-term practical needs. This archetype combines the Servant\'s commitment to practical work and meeting tangible needs, the Host\'s ability to generate and steward resources, and the Strategist\'s gift for long-term planning and systems thinking. They ensure that the practical infrastructure exists to support sustained community flourishing.\n\nThe integration of these gifts creates a powerful approach to organizational support and sustainability. The Servant provides the practical work ethic and attention to meeting real needs, ensuring that nothing essential is overlooked. The Host contributes the resource generation and stewardship skills needed to ensure adequate provision and wise allocation. The Strategist adds the long-term vision and systems thinking that ensures sustainability and growth over time. Together, they create the backbone of organizational health and longevity.\n\nThey excel as operations directors, facility managers, resource coordinators, and leaders of support systems within larger organizations. Their unique contribution is the ability to ensure that practical needs are met not just today but sustainably over the long term. The primary challenge they face is the tendency to become so focused on systems and efficiency that they lose sight of the people the systems are meant to serve. Learning to balance systematic excellence with personal connection and flexibility is crucial for their effectiveness and the health of their organizations.'
    },
    {
      name: 'The Tender Provider (Servant, Host, Lover)',
      description: 'The Tender Provider expresses deep compassion by tirelessly working and generously giving to meet the tangible needs of the hurting. This archetype combines the Servant\'s commitment to practical work and hands-on help, the Host\'s ability to provide resources and generous support, and the Lover\'s profound empathy and care for people\'s emotional well-being. They provide care that addresses both practical needs and emotional healing.\n\nThe harmony of these gifts creates a comprehensive approach to caregiving that is both practically effective and emotionally nurturing. The Servant provides the work ethic and practical skills needed to meet real, tangible needs with excellence. The Host contributes the resources and generosity that ensure adequate provision and support. The Lover adds the emotional sensitivity and empathy that makes all service feel genuinely caring and personally meaningful. Together, they create environments where people experience both practical help and emotional healing.\n\nThey excel as social workers, care coordinators, support service providers, and leaders of programs that serve vulnerable populations. Their unique contribution is the ability to provide comprehensive care that addresses both practical needs and emotional well-being. The primary challenge they face is emotional and physical exhaustion from trying to meet both the practical and emotional needs of those they serve. Developing sustainable self-care practices and learning to build support networks is essential for their long-term effectiveness.'
    },
    {
      name: 'The Devoted Caretaker (Enthusiast, Lover, Servant)',
      description: 'The Devoted Caretaker offers holistic care for others through uplifting encouragement, empathetic presence, and tangible acts of service. This archetype combines the Enthusiast\'s gift for building positive relationships and encouraging others, the Lover\'s profound empathy and emotional sensitivity, and the Servant\'s commitment to practical work and hands-on help. They provide care that is emotionally supportive, relationally warm, and practically helpful.\n\nThe integration of these gifts creates a unique caregiving style that addresses multiple dimensions of human need. The Enthusiast provides the positive energy and encouragement that lifts people\'s spirits and helps them feel valued. The Lover contributes the deep empathy and emotional connection that makes people feel truly understood and cared for. The Servant adds the practical work and tangible help that addresses real needs and makes a concrete difference in people\'s lives.\n\nThey excel as counselors, caregivers, support group leaders, and others in helping professions that require both emotional support and practical assistance. Their unique contribution is the ability to provide care that is simultaneously encouraging, empathetic, and practically helpful. The primary challenge they face is the emotional and physical drain of trying to meet all aspects of people\'s needs while maintaining their own well-being. Learning to set appropriate boundaries while maintaining their caring nature is crucial for their effectiveness and health.'
    },
    {
      name: 'The Practical Pioneer (Catalyst, Servant, Enthusiast)',
      description: 'The Practical Pioneer is an inspiring change-agent who combines transformative vision with hands-on work and infectious enthusiasm. This archetype brings together the Catalyst\'s drive for revolutionary change, the Servant\'s commitment to practical action, and the Enthusiast\'s gift for motivating and encouraging others. They pioneer new paths not just through bold ideas, but through joyful, practical work that invites others to join the adventure of building something better.\n\nThe synergy of these gifts creates a unique approach to leadership and change. The Catalyst provides the vision for what could be different, the Servant ensures that vision is grounded in practical, achievable action, and the Enthusiast infuses the entire endeavor with joy and community spirit. They are the startup founder who not only has a revolutionary idea but also rolls up their sleeves to do the work while creating a culture where everyone feels valued and excited to contribute.\n\nTheir leadership style is characterized by leading through example, enthusiasm, and hands-on involvement. They don\'t just direct others; they work alongside them, creating an environment where hard work feels like a joyful mission rather than drudgery. The primary tension they navigate is between the Catalyst\'s urgency for change and the need to maintain the positive, encouraging environment that the Enthusiast creates. When balanced, they become powerful pioneers who can launch new ventures while building strong, motivated teams committed to the vision.'
    },
    {
      name: 'The Compassionate Builder (Catalyst, Servant, Lover)',
      description: 'The Compassionate Builder is driven by a powerful combination of transformative vision, practical action, and deep empathy for human need. This archetype sees what is broken in the world, feels the pain it causes, and is compelled to physically build tangible solutions that address both the systemic issues and the human suffering they create. They embody the principle that true compassion requires both feeling deeply and acting decisively to create lasting change.\n\nThe integration of these three gifts creates a unique approach to addressing societal problems. The Catalyst identifies the root causes of suffering and injustice, the Lover feels deeply for those who are affected, and the Servant provides the practical skills and work ethic needed to build actual solutions. They are the ones who see homelessness and don\'t just feel bad about it or donate money—they research the systemic causes, feel the pain of those affected, and then personally get involved in building transitional housing programs.\n\nTheir contribution is characterized by solutions that are both systemically sound and deeply humane. They build organizations, programs, and initiatives that address root causes while treating people with dignity and care. The primary challenge they face is the emotional and physical toll of carrying both the vision for change and the practical responsibility for implementation while also bearing the emotional weight of those they serve. Learning to build sustainable systems and share the load with others is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Meticulous Motivator (Erudite, Servant, Enthusiast)',
      description: 'The Meticulous Motivator makes work and learning enjoyable and effective through clear instruction, practical help, and positive reinforcement. This archetype combines the Erudite\'s gift for understanding and teaching, the Servant\'s commitment to practical work and assistance, and the Enthusiast\'s ability to create positive, encouraging environments. They make complex tasks manageable and difficult work enjoyable through their unique blend of competence and encouragement.\n\nThe integration of these gifts creates a powerful approach to helping others succeed. The Erudite provides the clear understanding and teaching ability needed to help others learn and develop competencies. The Servant adds the practical support and hands-on assistance that ensures people have the help they need to succeed. The Enthusiast infuses the entire process with positive energy and encouragement, making work feel like a collaborative adventure rather than a burden.\n\nThey excel as trainers, supervisors, project coordinators, and team leaders who need to help others develop skills and complete challenging work. Their unique contribution is the ability to make difficult tasks both manageable and enjoyable through their combination of competence and encouragement. The primary challenge they face is taking on too much responsibility for others\' success and potentially burning out from trying to provide both the instruction and the encouragement needed by everyone around them. Learning to empower others to take ownership while providing appropriate support is key to their effectiveness.'
    },
    {
      name: 'The Wise Caretaker (Erudite, Servant, Lover)',
      description: 'The Wise Caretaker provides care that is not only compassionate and practical but also deeply wise and discerning. This archetype combines the Erudite\'s commitment to understanding and wisdom, the Servant\'s dedication to practical service and hands-on help, and the Lover\'s profound empathy and emotional sensitivity. They provide care that addresses not only immediate needs but also underlying issues, offering help that is both practically effective and emotionally nurturing.\n\nThe harmony of these gifts creates a comprehensive approach to caregiving. The Erudite provides the wisdom and discernment needed to understand the deeper issues behind surface problems and to offer counsel that addresses root causes. The Servant ensures that care includes practical, tangible help that meets real needs and makes a meaningful difference. The Lover adds the emotional sensitivity and empathy that makes care feel genuinely compassionate and personally meaningful.\n\nThey excel as healthcare providers, social workers, pastoral care providers, and others in helping professions that require both practical competence and emotional intelligence. Their unique contribution is the ability to provide care that is both wise and compassionate, addressing both practical needs and emotional well-being. The primary challenge they face is emotional exhaustion from carrying both the intellectual responsibility for understanding complex problems and the emotional weight of others\' pain. Developing sustainable self-care practices and appropriate boundaries is essential for their long-term effectiveness.'
    },
    {
      name: 'The Inspirational Implementer (Strategist, Servant, Enthusiast)',
      description: 'The Inspirational Implementer leads teams to execute plans with excellence by fostering a positive, high-morale, and collaborative environment. This archetype combines the Strategist\'s gift for clear planning and direction, the Servant\'s commitment to practical work and execution, and the Enthusiast\'s ability to create positive team dynamics and motivation. They ensure that great plans become great results through excellent execution and team engagement.\n\nThe synergy of these gifts creates a powerful approach to project leadership and team management. The Strategist provides the clear vision and systematic planning that gives everyone direction and confidence in the path forward. The Servant adds the practical work ethic and attention to detail that ensures excellent execution. The Enthusiast contributes the relational skills and positive energy that keeps teams motivated and connected throughout challenging projects. Together, they create an environment where difficult work becomes an enjoyable team adventure.\n\nThey excel as project managers, team leaders, implementation specialists, and leaders of groups tasked with executing complex plans. Their unique contribution is the ability to translate strategic plans into completed projects while maintaining high team morale and excellent quality. The primary challenge they face is the potential for taking on too much responsibility for both the work and the team\'s emotional state, leading to burnout or micromanagement. Learning to delegate effectively while maintaining their supportive leadership style is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Protective Architect (Strategist, Servant, Lover)',
      description: 'The Protective Architect builds great things while ensuring the process is practical, excellent, and deeply humane. This archetype combines the Strategist\'s gift for long-term planning and vision, the Servant\'s commitment to practical work and excellence, and the Lover\'s deep care for people\'s well-being and dignity. They create systems and projects that are not only well-designed and excellently executed but also considerate of human needs and feelings.\n\nThe integration of these gifts creates a unique approach to building and development that prioritizes both results and relationships. The Strategist provides the vision and planning that ensures projects serve long-term purposes and are well-designed. The Servant adds the practical skills and work ethic needed for excellent execution and attention to detail. The Lover ensures that throughout the process, people are treated with dignity and care, and that the final result serves human flourishing. Together, they build things that are both excellent and humane.\n\nThey excel as construction managers, program directors, development specialists, and leaders of projects that significantly impact people\'s lives. Their unique contribution is the ability to create excellent results while maintaining care for everyone involved in the process. The primary challenge they face is the potential tension between the Strategist\'s drive for efficiency and the Lover\'s concern for people\'s comfort, which can slow progress or create internal conflict. Learning to balance excellence with empathy and efficiency with care is their ongoing challenge.'
    }
  ],
  commission: 'Mark 10:43-44: "Whoever wants to become great among you must be your servant, and whoever wants to be first must be slave of all."'
}

export default function ServantPage() {
  return <GiftLayout gift={giftData} />
}
