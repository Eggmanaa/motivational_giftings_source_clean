

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Users, Heart, Lightbulb, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Enthusiast',
  subtitle: 'The Gift of Encouragement',
  nextGift: { name: 'The Host', path: '/host' },
  prevGift: { name: 'The Erudite', path: '/erudite' },
  logoPath: '/The Enthusiast The Gift of Encouragement Logo.png',
  colors: {
    primary: 'bg-rose-400',
    secondary: 'bg-rose-500',
    accent: 'bg-rose-600',
    light: 'bg-rose-50',
    text: 'text-rose-900',
    gradient: 'from-rose-400 to-rose-600'
  },
  metaphor: {
    title: 'The Magnet',
    description: 'The magnet represents the natural ability to attract and connect people through positive energy and genuine care. Like a magnet that draws metal filings into alignment, those with the gift of encouragement have a remarkable ability to draw people together and align them toward common goals.',
    icon: Users
  },
  profileSummary: 'The Enthusiast operates under a divine mandate to champion the potential in others and foster meaningful connections. They are natural connectors and motivators, driven by a genuine love for people and an unshakeable belief in their capacity to grow and succeed.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to encourage, then give encouragement."',
    '1 Thessalonians 5:11 - "Therefore encourage one another and build each other up, just as in fact you are doing."'
  ],
  descriptiveWords: ['Enthusiastic', 'Rallying', 'Expressive', 'Affirming', 'Motivational', 'Interpersonal'],
  coreFramework: {
    question: 'Are we building a bond?',
    questionDescription: 'The Enthusiast instinctively evaluates situations based on their potential for creating meaningful connections and positive relationships. They naturally think in terms of building bridges and fostering unity.',
    energizer: 'Positive Connection',
    energizerDescription: 'Enthusiasts are energized by being around positive, growth-minded people who share their optimism and desire for meaningful relationships. They thrive in environments of mutual encouragement.',
    drive: 'Relational Unity',
    driveDescription: 'They are compelled to create environments where people feel valued, connected, and motivated to reach their potential. Their greatest joy comes from seeing others succeed and relationships flourish.'
  },
  strengths: [
    {
      title: 'Natural Motivational Ability',
      description: 'They possess an extraordinary gift for inspiring others and helping them believe in their own potential and possibilities.'
    },
    {
      title: 'Relationship Building',
      description: 'They excel at creating meaningful connections between people and fostering environments of trust and collaboration.'
    },
    {
      title: 'Positive Energy',
      description: 'They bring an infectious optimism and enthusiasm that lifts the spirits of those around them and creates positive momentum.'
    },
    {
      title: 'Ability to See Potential',
      description: 'They have a remarkable ability to see the best in people and help them recognize and develop their own gifts and capabilities.'
    }
  ],
  challenges: [
    {
      title: 'Avoiding Difficult Conversations',
      description: 'Their desire to maintain positive relationships can lead them to avoid necessary but challenging conversations.'
    },
    {
      title: 'Over-Optimism',
      description: 'Their positive outlook can sometimes lead them to overlook real problems or minimize legitimate concerns.'
    },
    {
      title: 'People-Pleasing Tendencies',
      description: 'They may struggle to set boundaries or make decisions that might disappoint others, even when those decisions are necessary.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'Positive Harmony vs. Raw Truth',
      description: 'The Enthusiast\'s primary drive is to "encourage one another and build each other up." They strive to create a positive, hopeful atmosphere. This is in direct conflict with the Catalyst, who is compelled to speak raw, often disruptive, truths to spark transformation, regardless of how it impacts the harmony of the group.'
    },
    { 
      gift: 'Servant of All', 
      conflict: 'Relational Focus vs. Practical Tasks',
      description: 'For the Enthusiast, the quality of connection and team morale is paramount. They believe a happy team is a productive team. This can create friction with the Servant, who is laser-focused on completing the practical tasks at hand and can view the Enthusiast\'s efforts at team-building as a time-wasting distraction from the actual work.'
    },
    { 
      gift: 'Erudite', 
      conflict: 'Enthusiastic Expression vs. Quiet Contemplation',
      description: 'Enthusiasts are verbal processors who gain energy from interaction and expressive brainstorming. This can overwhelm the Erudite, who needs quiet solitude to think deeply and can find the Enthusiast\'s high energy to be a significant disruption to their intellectual process.'
    },
    { 
      gift: 'Host', 
      conflict: 'Inspirational Ideas vs. Resource Realities',
      description: 'The Enthusiast is a wellspring of inspirational, optimistic ideas, often focused on creating joyful experiences. This can clash with the Host, whose first question is about the budget, the plan, and the wise stewardship of resources. The Enthusiast\'s excitement can feel untethered from reality to the pragmatic Host.'
    },
    { 
      gift: 'Strategist', 
      conflict: 'Spontaneous Connection vs. The Fixed Agenda',
      description: 'An Enthusiast in a meeting may see an opportunity for spontaneous connection or celebration and want to pursue it. This directly conflicts with the Strategist, who is focused on diligently moving through the fixed agenda in a timely and efficient manner to achieve the meeting\'s goals.'
    },
    { 
      gift: 'Lover', 
      conflict: 'Uplifting Cheer vs. Deep Empathy',
      description: 'When encountering someone in pain, the Enthusiast\'s instinct is to cheer them up, offer encouragement, and paint a picture of a hopeful future. This can be jarring for the Lover, whose primary need is to have their painful feelings seen, validated, and sat with—not to be cheered out of them. The Enthusiast\'s good intentions can feel like a dismissal of the Lover\'s actual emotional state.'
    }
  ],
  leadershipStyle: {
    title: 'Inspirational Connector',
    description: 'Encouragement-oriented leaders inspire through relationships and positive vision.',
    characteristics: ['Motivational Leadership', 'Team Building', 'Positive Culture Creation', 'Relationship-Focused', 'Inspirational Communication']
  },
  interactions: [
    'Appreciate their efforts to maintain positive relationships and team morale.',
    'Help them balance optimism with realistic assessment of challenges.',
    'Support them in having difficult conversations when necessary.',
    'Value their ability to see potential in others and build strong teams.'
  ],
  archetypes: [
    {
      name: 'The Insightful Inspirer (Catalyst, Erudite, Enthusiast)',
      description: 'The Insightful Inspirer is a rare and powerful communicator who bridges the worlds of profound truth and human connection. This individual possesses the Catalyst\'s discerning eye for what is true and transformative, the Erudite\'s ability to understand and articulate complex ideas with clarity, and the Enthusiast\'s magnetic gift for rallying and inspiring people. They are the "Rallying Reformer" and the "Engaging Professor" combined, capable of taking a difficult, even disruptive, truth and framing it within a narrative of hope and possibility that people are excited to be a part of.\n\nThe synergy of these gifts creates a remarkable communication style. The raw, often harsh, truth of the Catalyst is filtered through the Erudite\'s patient and logical framework, making it understandable rather than just confrontational. Then, the Enthusiast infuses this well-reasoned message with infectious optimism and relational warmth. The result is a person who can stand before a crowd, call out a deep-seated problem (Catalyst), explain its root causes with brilliant clarity (Erudite), and then paint a compelling picture of a better future that makes everyone want to sign up for the journey (Enthusiast). They answer the core questions of their audience simultaneously: providing the truth the Catalyst craves, the substance the Erudite respects, and the bond the Enthusiast needs.\n\nThey are natural thought leaders, keynote speakers, and movement builders. Their unique gift is to make wisdom accessible and truth attractive. The primary tension they must manage is between the Catalyst\'s drive for "raw truth" and the Enthusiast\'s desire for "positive harmony." This can create an internal struggle between saying what needs to be said and maintaining relational peace. When they learn to hold this tension, they become masters of timing and tone, knowing when to challenge and when to encourage. Their greatest pitfall is the Enthusiast\'s vulnerability to a "superstar persona," where the affirmation they receive for their gifts becomes more important than the truth they are called to deliver. Humility is the anchor that keeps their powerful gift pure.'
    },
    {
      name: 'The Galvanizing Leader (Catalyst, Strategist, Enthusiast)',
      description: 'The Galvanizing Leader is a potent combination of vision, strategy, and inspiration. This individual blends the Catalyst\'s disruptive truth-telling, the Strategist\'s clear-eyed planning, and the Enthusiast\'s magnetic ability to rally people around a cause. They are uniquely capable of seeing what needs to change, architecting the plan to get there, and inspiring a loyal team to join them on the adventure with passion and commitment. They are the leader who can deliver hard news about the company\'s challenges in one breath and, in the next, paint such a compelling picture of the future that the team leaves the meeting more energized than ever.\n\nThis archetype\'s power lies in its ability to manage and merge seemingly contradictory energies. The Catalyst\'s drive for transformation provides the "why." The Strategist\'s architectural mind provides the "how." And the Enthusiast\'s relational gift provides the "who"—the motivated, aligned team that will make it all happen. They are a "Visionary Architect" and an "Inspirational Leader" rolled into one. This blend allows them to answer the core questions of a diverse team: they provide the clear direction a Strategist needs, the authentic mission a Catalyst craves, and the sense of shared purpose and connection an Enthusiast thrives on.\n\nThey excel as CEOs, political leaders, and heads of movements. They don\'t just manage; they mobilize. The central tension they must navigate is between the Catalyst\'s uncompromising directness and the Enthusiast\'s desire for positive harmony. If unbalanced, they can either become too harsh, alienating their team, or too focused on being liked, watering down the necessary hard truths. When they find the sweet spot, they lead with what could be called "inspirational honesty." Their greatest pitfall is the combined drive of all three gifts for forward momentum, which can lead to burnout for both themselves and their teams. Learning to build rhythms of rest and celebration into their strategic plans is crucial for sustaining the very passion that makes them so effective.'
    },
    {
      name: 'The Engaging Mentor (Erudite, Strategist, Enthusiast)',
      description: 'The Engaging Mentor is a developer of people who combines clear, strategic guidance with inspiring, motivational coaching. This archetype blends the Erudite\'s deep understanding and teaching ability, the Strategist\'s gift for creating clear pathways to goals, and the Enthusiast\'s talent for inspiring and encouraging others. They are uniquely equipped to help people grow by providing both the intellectual framework and the emotional support needed for development.\n\nThe integration of these gifts creates a powerful mentoring style. The Erudite provides the knowledge base and teaching framework needed to help others understand complex concepts and develop competencies. The Strategist creates clear development plans and pathways, breaking down growth goals into achievable steps. The Enthusiast provides the relational warmth and encouragement that makes the learning process enjoyable and sustainable. Together, they create an environment where people can grow both intellectually and personally.\n\nThey excel as executive coaches, professors, training directors, and leaders of development programs. Their unique contribution is the ability to combine rigorous instruction with inspiring motivation, making learning both substantive and enjoyable. The primary challenge they face is the potential for becoming too invested in others\' success, where their desire to see people grow can lead to over-involvement or taking responsibility for others\' progress. Learning to provide excellent guidance while allowing others to take ownership of their development is crucial for both their effectiveness and their emotional well-being.'
    },
    {
      name: 'The Joyful Benefactor (Servant, Host, Enthusiast)',
      description: 'The Joyful Benefactor creates a culture of celebration and community through tireless service and lavish hospitality. This archetype combines the Servant\'s commitment to practical work and meeting needs, the Host\'s ability to provide resources and create generous environments, and the Enthusiast\'s gift for building positive relationships and creating joyful experiences. They excel at creating environments where people feel both practically cared for and emotionally celebrated.\n\nThe synergy of these gifts creates a unique approach to service and hospitality. The Servant provides the practical work and attention to detail needed to ensure that events and experiences are well-organized and that people\'s needs are genuinely met. The Host contributes the resources and generosity that make experiences truly special and memorable. The Enthusiast adds the relational warmth and celebratory spirit that transforms practical service into joyful community experiences.\n\nThey excel as event coordinators, hospitality directors, community organizers, and leaders of programs that combine practical service with community building. Their unique contribution is the ability to serve others in ways that are both practically helpful and emotionally uplifting. The primary challenge they face is the potential for exhaustion from trying to meet both the practical and emotional needs of everyone around them. Learning to delegate and to accept help from others while maintaining their generous spirit is crucial for their sustainability.'
    },
    {
      name: 'The Compassionate Agitator (Enthusiast, Lover, Catalyst)',
      description: 'The Compassionate Agitator is a powerful advocate who challenges injustice through the lens of deep love and connection. This archetype combines the Enthusiast\'s ability to rally and inspire people, the Lover\'s profound empathy and care for human dignity, and the Catalyst\'s uncompromising drive to confront broken systems. They are driven by a passionate love for people that compels them to speak hard truths and challenge systems that cause harm, but they do so with a heart full of compassion rather than condemnation.\n\nThe dynamic tension within this archetype creates a unique form of advocacy. The Lover\'s deep empathy makes them acutely aware of human suffering and injustice, while the Catalyst provides the courage to speak truth to power and confront systems that perpetuate harm. The Enthusiast\'s gift for connection and inspiration enables them to rally others to the cause and build movements for change. Unlike harsh critics who alienate through condemnation, they challenge systems while simultaneously offering hope and building community among those working for change.\n\nThey excel as social justice advocates, community organizers, and leaders of movements for systemic change. Their unique contribution is the ability to confront injustice with a heart of love, making their message both challenging and hopeful. The primary challenge they face is emotional burnout from carrying the weight of others\' pain while simultaneously fighting against systems of injustice. They must learn to balance their passionate advocacy with self-care and sustainable practices that allow them to maintain their effectiveness over the long term.'
    },
    {
      name: 'The Devoted Caretaker (Enthusiast, Lover, Servant)',
      description: 'The Devoted Caretaker offers holistic care for others through uplifting encouragement, empathetic presence, and tangible acts of service. This archetype combines the Enthusiast\'s gift for building positive relationships and encouraging others, the Lover\'s profound empathy and emotional sensitivity, and the Servant\'s commitment to practical work and hands-on help. They provide care that is emotionally supportive, relationally warm, and practically helpful.\n\nThe integration of these gifts creates a unique caregiving style that addresses multiple dimensions of human need. The Enthusiast provides the positive energy and encouragement that lifts people\'s spirits and helps them feel valued. The Lover contributes the deep empathy and emotional connection that makes people feel truly understood and cared for. The Servant adds the practical work and tangible help that addresses real needs and makes a concrete difference in people\'s lives.\n\nThey excel as counselors, caregivers, support group leaders, and others in helping professions that require both emotional support and practical assistance. Their unique contribution is the ability to provide care that is simultaneously encouraging, empathetic, and practically helpful. The primary challenge they face is the emotional and physical drain of trying to meet all aspects of people\'s needs while maintaining their own well-being. Learning to set appropriate boundaries while maintaining their caring nature is crucial for their effectiveness and health.'
    },
    {
      name: 'The Affectionate Counselor (Enthusiast, Lover, Erudite)',
      description: 'The Affectionate Counselor creates a safe and uplifting space where deep empathy is paired with wise, insightful counsel. This archetype combines the Enthusiast\'s gift for building positive relationships and encouraging others, the Lover\'s profound empathy and emotional sensitivity, and the Erudite\'s commitment to understanding and wisdom. They provide counseling and support that is both emotionally nurturing and intellectually sound.\n\nThe synergy of these gifts creates a unique counseling style. The Enthusiast provides the relational warmth and positive energy that makes people feel welcomed and valued, creating an environment where people want to open up and engage. The Lover provides the deep empathy and emotional sensitivity needed to truly understand and connect with people\'s pain and struggles. The Erudite adds the wisdom and analytical thinking needed to provide counsel that is not only caring but also intellectually sound and helpful.\n\nThey excel as therapists, counselors, spiritual directors, and support group leaders. Their unique contribution is the ability to provide counsel that is both emotionally supportive and intellectually valuable. The primary challenge they face is emotional overwhelm from taking on too much of others\' pain while also feeling responsible for providing perfect counsel. Learning to maintain appropriate boundaries while providing excellent care is essential for their long-term effectiveness and emotional health.'
    },
    {
      name: 'The Lavish Celebrant (Enthusiast, Lover, Host)',
      description: 'The Lavish Celebrant builds community by generously creating beautiful, welcoming experiences where people feel cherished and connected. This archetype combines the Enthusiast\'s gift for building positive relationships and creating celebratory environments, the Lover\'s deep empathy and care for people\'s emotional well-being, and the Host\'s ability to provide resources and create generous experiences. They excel at creating events and environments where people feel both emotionally valued and lavishly cared for.\n\nThe integration of these gifts creates a unique approach to community building and hospitality. The Enthusiast provides the relational energy and celebratory spirit that makes gatherings feel joyful and meaningful. The Lover adds the emotional sensitivity and care that ensures every person feels individually valued and welcomed. The Host contributes the resources and generous provision that makes experiences truly special and memorable. Together, they create communities where people feel deeply connected and celebrated.\n\nThey excel as event planners, hospitality coordinators, community builders, and leaders of programs that focus on celebration and connection. Their unique contribution is the ability to create experiences that are both emotionally meaningful and generously provided. The primary challenge they face is the emotional and financial cost of trying to create perfect experiences for everyone, which can lead to exhaustion or financial strain. Learning to balance generous hospitality with sustainable practices and to accept help from others is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Encouraging Shepherd (Enthusiast, Lover, Strategist)',
      description: 'The Encouraging Shepherd leads teams toward goals by fostering a culture of profound psychological safety, connection, and inspiration. This archetype combines the Enthusiast\'s gift for building positive relationships and motivating others, the Lover\'s deep empathy and care for people\'s emotional well-being, and the Strategist\'s ability to create clear direction and pathways to success. They create environments where people feel both supported and directed toward meaningful goals.\n\nThe harmony of these gifts creates a unique leadership style that prioritizes both people and progress. The Enthusiast provides the relational energy and positive motivation that makes people want to engage and contribute. The Lover adds the emotional intelligence and care that ensures people feel safe and valued throughout the journey. The Strategist contributes the vision and planning that gives direction and meaning to the collective effort. Together, they create teams that are both high-performing and emotionally healthy.\n\nThey excel as team leaders, department heads, project managers, and leaders of groups that require both strong performance and high morale. Their unique contribution is the ability to achieve results while maintaining team unity and individual well-being. The primary challenge they face is the potential tension between the Strategist\'s drive for results and the Lover\'s concern for people\'s feelings, which can create internal conflict when tough decisions are required. Learning to make necessary decisions while maintaining care and support for team members is their ongoing leadership challenge.'
    },
    {
      name: 'The Practical Pioneer (Catalyst, Servant, Enthusiast)',
      description: 'The Practical Pioneer is an inspiring change-agent who combines transformative vision with hands-on work and infectious enthusiasm. This archetype brings together the Catalyst\'s drive for revolutionary change, the Servant\'s commitment to practical action, and the Enthusiast\'s gift for motivating and encouraging others. They pioneer new paths not just through bold ideas, but through joyful, practical work that invites others to join the adventure of building something better.\n\nThe synergy of these gifts creates a unique approach to leadership and change. The Catalyst provides the vision for what could be different, the Servant ensures that vision is grounded in practical, achievable action, and the Enthusiast infuses the entire endeavor with joy and community spirit. They are the startup founder who not only has a revolutionary idea but also rolls up their sleeves to do the work while creating a culture where everyone feels valued and excited to contribute.\n\nTheir leadership style is characterized by leading through example, enthusiasm, and hands-on involvement. They don\'t just direct others; they work alongside them, creating an environment where hard work feels like a joyful mission rather than drudgery. The primary tension they navigate is between the Catalyst\'s urgency for change and the need to maintain the positive, encouraging environment that the Enthusiast creates. When balanced, they become powerful pioneers who can launch new ventures while building strong, motivated teams committed to the vision.'
    },
    {
      name: 'The Generous Pioneer (Catalyst, Host, Enthusiast)',
      description: 'The Generous Pioneer is a visionary who funds and celebrates revolutionary new ventures while inspiring others to invest in bold visions of the future. This archetype combines the Catalyst\'s drive for transformative change, the Host\'s ability to provide and multiply resources, and the Enthusiast\'s gift for building excitement and community around new initiatives. They are the ones who not only see what could be different but also provide the resources and create the celebratory culture needed to make revolutionary ideas reality.\n\nThe harmony of these gifts creates a powerful combination of vision, provision, and inspiration. The Catalyst identifies opportunities for breakthrough change, the Host provides the financial backing and resource management needed to launch new ventures, and the Enthusiast creates the excitement and community spirit that attracts others to invest—both financially and personally—in the vision. They are natural venture philanthropists and social entrepreneurs who understand that revolutionary change requires both adequate funding and passionate people.\n\nTheir leadership style is characterized by generous investment in new ideas and the ability to create infectious enthusiasm around innovative ventures. They excel at identifying promising startups, social enterprises, and revolutionary movements, then providing both the resources and the community support needed for success. The primary challenge they face is the Host\'s tendency toward controlling their investments combined with the Enthusiast\'s desire to be involved in every exciting new project. Learning to give generously while releasing control and to focus their enthusiasm strategically is key to their effectiveness.'
    },
    {
      name: 'The Meticulous Motivator (Erudite, Servant, Enthusiast)',
      description: 'The Meticulous Motivator makes work and learning enjoyable and effective through clear instruction, practical help, and positive reinforcement. This archetype combines the Erudite\'s gift for understanding and teaching, the Servant\'s commitment to practical work and assistance, and the Enthusiast\'s ability to create positive, encouraging environments. They make complex tasks manageable and difficult work enjoyable through their unique blend of competence and encouragement.\n\nThe integration of these gifts creates a powerful approach to helping others succeed. The Erudite provides the clear understanding and teaching ability needed to help others learn and develop competencies. The Servant adds the practical support and hands-on assistance that ensures people have the help they need to succeed. The Enthusiast infuses the entire process with positive energy and encouragement, making work feel like a collaborative adventure rather than a burden.\n\nThey excel as trainers, supervisors, project coordinators, and team leaders who need to help others develop skills and complete challenging work. Their unique contribution is the ability to make difficult tasks both manageable and enjoyable through their combination of competence and encouragement. The primary challenge they face is taking on too much responsibility for others\' success and potentially burning out from trying to provide both the instruction and the encouragement needed by everyone around them. Learning to empower others to take ownership while providing appropriate support is key to their effectiveness.'
    },
    {
      name: 'The Prudent Mentor (Erudite, Host, Enthusiast)',
      description: 'The Prudent Mentor wisely invests in the potential of others, providing both the resources and the inspiration needed for them to flourish. This archetype combines the Erudite\'s commitment to understanding and teaching, the Host\'s ability to provide and steward resources, and the Enthusiast\'s gift for inspiring and encouraging others. They invest in people\'s development through both intellectual input and resource provision, creating opportunities for others to grow and succeed.\n\nThe synergy of these gifts creates a powerful mentoring approach. The Erudite provides the knowledge base and teaching framework needed to help others develop intellectually and professionally. The Host contributes the resources and opportunities needed to support people\'s growth, whether through funding, connections, or access to tools and training. The Enthusiast adds the encouragement and inspiration that motivates people to pursue their potential and persist through challenges.\n\nThey excel as scholarship providers, business mentors, development directors, and leaders of programs that invest in people\'s growth and potential. Their unique contribution is the ability to combine intellectual development with resource provision and inspirational support. The primary challenge they face is the tendency to over-invest in people who may not be ready to receive or use the investment well, leading to disappointment or resource waste. Learning to discern readiness and to provide appropriate levels of investment is crucial for their effectiveness.'
    },
    {
      name: 'The Inspirational Implementer (Strategist, Servant, Enthusiast)',
      description: 'The Inspirational Implementer leads teams to execute plans with excellence by fostering a positive, high-morale, and collaborative environment. This archetype combines the Strategist\'s gift for clear planning and direction, the Servant\'s commitment to practical work and execution, and the Enthusiast\'s ability to create positive team dynamics and motivation. They ensure that great plans become great results through excellent execution and team engagement.\n\nThe synergy of these gifts creates a powerful approach to project leadership and team management. The Strategist provides the clear vision and systematic planning that gives everyone direction and confidence in the path forward. The Servant adds the practical work ethic and attention to detail that ensures excellent execution. The Enthusiast contributes the relational skills and positive energy that keeps teams motivated and connected throughout challenging projects. Together, they create an environment where difficult work becomes an enjoyable team adventure.\n\nThey excel as project managers, team leaders, implementation specialists, and leaders of groups tasked with executing complex plans. Their unique contribution is the ability to translate strategic plans into completed projects while maintaining high team morale and excellent quality. The primary challenge they face is the potential for taking on too much responsibility for both the work and the team\'s emotional state, leading to burnout or micromanagement. Learning to delegate effectively while maintaining their supportive leadership style is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Kingdom Cultivator (Strategist, Host, Enthusiast)',
      description: 'The Kingdom Cultivator builds and grows organizations by aligning a compelling vision, strategic resources, and an inspired culture. This archetype combines the Strategist\'s gift for vision and planning, the Host\'s ability to generate and steward resources, and the Enthusiast\'s talent for creating positive culture and inspiring others. They create organizations that are not only well-planned and well-funded but also energizing and inspiring places to work and engage.\n\nThe synergy of these gifts creates a powerful approach to organizational development and growth. The Strategist provides the vision and systematic planning that gives the organization clear direction and sustainable structure. The Host contributes the resource generation and stewardship that ensures adequate funding and wise allocation. The Enthusiast adds the cultural leadership and inspirational energy that makes the organization an attractive place for talented people to contribute. Together, they create organizations that grow both in impact and in the quality of community they provide.\n\nThey excel as organizational founders, executive directors, development leaders, and heads of growing institutions. Their unique contribution is the ability to build organizations that are simultaneously effective, sustainable, and inspiring. The primary challenge they face is the tendency to focus so much on growth and vision that they lose touch with the day-to-day operational needs or individual concerns of people within the organization. Learning to balance visionary leadership with operational attention and individual care is crucial for their long-term success.'
    }
  ],
  commission: 'Hebrews 10:24: "And let us consider how we may spur one another on toward love and good deeds."'
}

export default function EnthusiastPage() {
  return <GiftLayout gift={giftData} />
}
