

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Building, Heart, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Host',
  subtitle: 'The Gift of Giving',
  nextGift: { name: 'The Strategist', path: '/strategist' },
  prevGift: { name: 'The Enthusiast', path: '/enthusiast' },
  logoPath: '/The Host The Gift of Giving Logo.png',
  colors: {
    primary: 'bg-green-600',
    secondary: 'bg-green-700',
    accent: 'bg-green-800',
    light: 'bg-green-50',
    text: 'text-green-900',
    gradient: 'from-green-600 to-green-800'
  },
  metaphor: {
    title: 'The Silo',
    description: 'The silo represents the strategic storage and distribution of resources for maximum impact. Like a grain silo that preserves harvest abundance for future seasons, those with the gift of giving understand how to steward resources wisely and release them strategically for the greatest benefit.',
    icon: Building
  },
  profileSummary: 'The Host understands that all resources are entrusted to them for the benefit of others through strategic stewardship. They are driven not by accumulation but by multiplication—finding ways to use what they have been given to empower others and create sustainable impact.',
  foundationalVerses: [
    'Romans 12:8 - "If it is giving, then give generously."',
    '2 Corinthians 9:7 - "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."'
  ],
  descriptiveWords: ['Generous', 'Multiplier', 'Hospitable', 'Prudent', 'Empowering', 'Abundant'],
  coreFramework: {
    question: 'How are we stewarding our resources?',
    questionDescription: 'The Host instinctively evaluates situations based on resource stewardship and the potential for strategic impact. They naturally think in terms of wise investment and generous multiplication.',
    energizer: 'Strategic Generosity',
    energizerDescription: 'Hosts are energized by opportunities to deploy resources in ways that empower others and create lasting impact. They thrive when they can see their giving multiply and benefit many.',
    drive: 'Resource Multiplication',
    driveDescription: 'They are compelled to steward resources wisely and give strategically to create maximum positive impact. Their greatest joy comes from seeing their generosity empower others to succeed and give in return.'
  },
  strengths: [
    {
      title: 'Strategic Generosity',
      description: 'They possess an exceptional ability to give in ways that create maximum impact and empower others to succeed and give in return.'
    },
    {
      title: 'Resource Wisdom',
      description: 'They have a natural understanding of how to manage, preserve, and multiply resources for long-term benefit rather than short-term gratification.'
    },
    {
      title: 'Empowerment Focus',
      description: 'They excel at using their resources to empower others, creating opportunities for people to develop their own capabilities and become successful.'
    },
    {
      title: 'Multiplication Mindset',
      description: 'They think in terms of creating systems and opportunities that multiply impact rather than simply meeting immediate needs.'
    }
  ],
  challenges: [
    {
      title: 'Tendency to Control Outcomes',
      description: 'Their strategic approach to giving can sometimes lead them to try to control how their gifts are used rather than trusting the recipients.'
    },
    {
      title: 'Difficulty with Spontaneous Giving',
      description: 'Their preference for strategic planning can make it challenging for them to respond to immediate, unplanned needs with flexibility.'
    },
    {
      title: 'Judgment of Poor Stewardship',
      description: 'They may become frustrated with others who don\'t share their commitment to wise resource management and strategic thinking.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'Wise Stewardship vs. Bold Risk',
      description: 'The Host is a prudent investor, needing to see a thoughtful plan before committing resources. This puts them in direct conflict with the Catalyst, who is willing to take bold, intuitive risks and may ask for significant resources to fund a revolutionary vision that lacks a detailed financial projection.'
    },
    { 
      gift: 'Servant of All', 
      conflict: 'Lavish Provision vs. Equitable Contribution',
      description: 'The Host finds joy in providing generously and creating abundance for the community. This can create friction with the Servant, who is wired to believe in fairness and equitable contribution, and may become resentful when the Host\'s generosity allows others to avoid doing their fair share of the work.'
    },
    { 
      gift: 'Erudite', 
      conflict: 'Practical Investment vs. Theoretical Exploration',
      description: 'The Host views resources (including time and money) as investments that should produce a tangible, fruitful outcome. This can clash with the Erudite, who is capable of pursuing knowledge for its own sake, which can seem like an unproductive and unwise use of precious resources to the results-oriented Host.'
    },
    { 
      gift: 'Enthusiast', 
      conflict: 'Resource Realities vs. Inspirational Ideas',
      description: 'The Host\'s mind immediately goes to the practical questions of budget and sustainability. This often tempers the grand, inspirational ideas of the Enthusiast, who is focused on the excitement of the vision rather than the financial realities of its implementation. The Host\'s practicality can feel like negativity to the Enthusiast.'
    },
    { 
      gift: 'Strategist', 
      conflict: 'Financial Prudence vs. Visionary Spending',
      description: 'While both gifts are planners, the Host tends to be more conservative, focusing on prudent investments and sustainable growth. This can conflict with the Strategist, who may be willing to engage in significant "visionary spending" and take on debt to achieve a critical, long-range goal.'
    },
    { 
      gift: 'Lover', 
      conflict: 'Collective Stewardship vs. Individual Care',
      description: 'The Host is wired to think about stewarding resources for the greatest good of the whole community. This can create tension with the Lover, who is often moved by the deep, acute pain of a single individual and may advocate for using resources in a way that, while compassionate, is not the most efficient or strategic for the collective.'
    }
  ],
  leadershipStyle: {
    title: 'Empowering Steward',
    description: 'Giving-oriented leaders inspire through strategic generosity and resource multiplication.',
    characteristics: ['Strategic Giving', 'Resource Development', 'Empowerment Leadership', 'Multiplication Focus', 'Stewardship Excellence']
  },
  interactions: [
    'Respect their desire to understand how resources will be used before committing.',
    'Show them the long-term impact and multiplication potential of projects.',
    'Don\'t pressure them for immediate decisions; they need time to consider strategic implications.',
    'Appreciate their commitment to wise stewardship and empowerment of others.'
  ],
  archetypes: [
    {
      name: 'The Scholarly Investor (Catalyst, Erudite, Host)',
      description: 'The Scholarly Investor is a revolutionary with a portfolio. This archetype combines the Catalyst\'s drive to uproot and transform with the Erudite\'s analytical rigor and the Host\'s genius for stewarding and multiplying resources. They see a broken world not just as a problem to be solved, but as an opportunity for strategic investment. Their core motivation is to identify transformative, truth-based ideas and then provide the capital and structure needed to bring them to scale. They are the venture philanthropist who doesn\'t just write checks, but performs intense due diligence to find the most innovative non-profits, funding the ones with the most disruptive and well-researched models for change.\n\nThe internal dynamic of this archetype is one of validation and provision. The Catalyst\'s intuitive hit—"This is the truth that will change everything!"—is immediately subjected to the Erudite\'s scrutiny: "Is this idea sound? Is the data valid? Is this worthy of investment?" Once the idea passes this intellectual stress test, the Host\'s mind takes over, asking, "How can we steward our resources to give this idea the greatest possible impact?" This process prevents the impulsive risk-taking of a pure Catalyst and grounds their revolutionary zeal in prudent, well-researched financial strategy. They are the "Resourced Revolutionary" and "Wise Investor" combined into a single, powerful force for change.\n\nTheir leadership style is that of an empowering benefactor. They create opportunities for others by funding scholarships, research grants, and start-ups that align with their vision for a better future. Their challenge lies in the Host\'s potential for "controlling generosity." They must learn to release control, to trust the leaders they invest in, and to avoid micromanaging the projects they fund. Their highest calling is to become a cheerful giver whose investments are guided by validated truth, empowering others to build the new world they so clearly envision.'
    },
    {
      name: 'The Resourced Revolutionary (Catalyst, Strategist, Host)',
      description: 'The Resourced Revolutionary is a kingdom builder in the truest sense. This archetype possesses the Catalyst\'s bold, world-changing vision, the Strategist\'s genius for long-range planning, and the Host\'s ability to generate and steward the resources necessary to fund the revolution. They think in terms of decades and generations, architecting and financing large-scale movements that aim to transform society. They don\'t just have an idea; they have a business plan, a fundraising strategy, and the vision to build an endowment that will outlive them.\n\nThe synergy between these three gifts is exceptionally powerful. The Catalyst identifies the broken system and envisions a new reality. The Strategist designs the institution—the university, the foundation, the social enterprise—that will bring that new reality into being. Then, the Host provides the fuel for the engine, expertly multiplying resources and making prudent investments to ensure the vision is not only launched but sustained for the long haul. This archetype resolves the inherent conflict between the Catalyst\'s "bold risk" and the Host\'s "wise stewardship." The Strategist\'s influence allows them to take calculated, visionary risks that are backed by a sound, long-term financial plan, satisfying both the desire for revolution and the need for prudence.\n\nThey are the founders of major philanthropic foundations, the builders of enduring ministries, and the social entrepreneurs who create for-profit companies to fund non-profit work. Their leadership is characterized by a rare combination of moral courage and financial acumen. The core challenge for the Resourced Revolutionary lies in the temptation to believe that resources alone can solve problems. They must constantly guard against the Host\'s tendency to micromanage their investments and the Strategist\'s focus on the plan over people. Their highest calling is to remember that their greatest resource is not their money, but the people their vision is meant to empower. They succeed when they build not just institutions, but communities.'
    },
    {
      name: 'The Prudent Architect (Erudite, Strategist, Host)',
      description: 'The Prudent Architect is a builder of enduring, well-resourced institutions based on deep research and sound strategic planning. This archetype combines the Erudite\'s commitment to thorough understanding and intellectual rigor, the Strategist\'s gift for comprehensive long-term planning, and the Host\'s ability to generate and steward resources wisely. They create institutions and systems that are not only intellectually sound and strategically designed but also financially sustainable and resource-rich.\n\nThe synergy of these gifts creates a powerful approach to institutional building. The Erudite provides the research foundation and intellectual framework, ensuring that every initiative is built on solid theoretical ground and thoroughly understood principles. The Strategist architects the long-term plan, designing systems and structures that can grow and adapt over time. The Host provides the resource management and financial stewardship needed to ensure sustainability and growth. Together, they create institutions that are built to last and equipped to thrive.\n\nThey excel as founders of educational institutions, research organizations, foundations, and other enduring enterprises that require both intellectual depth and financial wisdom. Their unique contribution is the ability to build institutions that combine scholarly excellence with practical sustainability. The primary challenge they face is the tendency toward over-planning and resource hoarding, where the desire for perfect preparation and financial security can delay action or prevent risk-taking. Learning to balance prudence with appropriate risk-taking and to act decisively when adequate preparation has been achieved is key to their effectiveness.'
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
      name: 'The Lavish Celebrant (Enthusiast, Lover, Host)',
      description: 'The Lavish Celebrant builds community by generously creating beautiful, welcoming experiences where people feel cherished and connected. This archetype combines the Enthusiast\'s gift for building positive relationships and creating celebratory environments, the Lover\'s deep empathy and care for people\'s emotional well-being, and the Host\'s ability to provide resources and create generous experiences. They excel at creating events and environments where people feel both emotionally valued and lavishly cared for.\n\nThe integration of these gifts creates a unique approach to community building and hospitality. The Enthusiast provides the relational energy and celebratory spirit that makes gatherings feel joyful and meaningful. The Lover adds the emotional sensitivity and care that ensures every person feels individually valued and welcomed. The Host contributes the resources and generous provision that makes experiences truly special and memorable. Together, they create communities where people feel deeply connected and celebrated.\n\nThey excel as event planners, hospitality coordinators, community builders, and leaders of programs that focus on celebration and connection. Their unique contribution is the ability to create experiences that are both emotionally meaningful and generously provided. The primary challenge they face is the emotional and financial cost of trying to create perfect experiences for everyone, which can lead to exhaustion or financial strain. Learning to balance generous hospitality with sustainable practices and to accept help from others is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Generous Pioneer (Catalyst, Host, Enthusiast)',
      description: 'The Generous Pioneer is a visionary who funds and celebrates revolutionary new ventures while inspiring others to invest in bold visions of the future. This archetype combines the Catalyst\'s drive for transformative change, the Host\'s ability to provide and multiply resources, and the Enthusiast\'s gift for building excitement and community around new initiatives. They are the ones who not only see what could be different but also provide the resources and create the celebratory culture needed to make revolutionary ideas reality.\n\nThe harmony of these gifts creates a powerful combination of vision, provision, and inspiration. The Catalyst identifies opportunities for breakthrough change, the Host provides the financial backing and resource management needed to launch new ventures, and the Enthusiast creates the excitement and community spirit that attracts others to invest—both financially and personally—in the vision. They are natural venture philanthropists and social entrepreneurs who understand that revolutionary change requires both adequate funding and passionate people.\n\nTheir leadership style is characterized by generous investment in new ideas and the ability to create infectious enthusiasm around innovative ventures. They excel at identifying promising startups, social enterprises, and revolutionary movements, then providing both the resources and the community support needed for success. The primary challenge they face is the Host\'s tendency toward controlling their investments combined with the Enthusiast\'s desire to be involved in every exciting new project. Learning to give generously while releasing control and to focus their enthusiasm strategically is key to their effectiveness.'
    },
    {
      name: 'The Resourced Healer (Catalyst, Host, Lover)',
      description: 'The Resourced Healer is driven by a powerful combination of transformative vision, generous provision, and deep compassion for human suffering. This archetype identifies the root causes of pain and brokenness in the world and then builds and funds the institutions necessary for healing and restoration. They understand that true healing requires both addressing systemic causes of suffering and providing the resources and care needed for individual restoration.\n\nThe integration of these three gifts creates a unique approach to addressing human need. The Catalyst provides the insight to see what is truly causing harm and what needs to change, the Host provides the resources and institutional framework needed to create lasting solutions, and the Lover ensures that all efforts are grounded in genuine care for human dignity and well-being. They are the ones who build hospitals, establish healing centers, and create endowments for programs that address both individual trauma and systemic injustice.\n\nTheir contribution is characterized by comprehensive approaches to healing that address both immediate needs and root causes. They build institutions that are both well-funded and deeply compassionate, creating environments where true restoration can take place. The primary challenge they face is the emotional toll of seeing clearly the depth of human suffering while bearing the responsibility for building adequate responses. They must learn to balance their deep empathy with the strategic thinking required for institutional leadership, ensuring that their compassion leads to effective action rather than overwhelming emotion.'
    },
    {
      name: 'The Prudent Mentor (Erudite, Host, Enthusiast)',
      description: 'The Prudent Mentor wisely invests in the potential of others, providing both the resources and the inspiration needed for them to flourish. This archetype combines the Erudite\'s commitment to understanding and teaching, the Host\'s ability to provide and steward resources, and the Enthusiast\'s gift for inspiring and encouraging others. They invest in people\'s development through both intellectual input and resource provision, creating opportunities for others to grow and succeed.\n\nThe synergy of these gifts creates a powerful mentoring approach. The Erudite provides the knowledge base and teaching framework needed to help others develop intellectually and professionally. The Host contributes the resources and opportunities needed to support people\'s growth, whether through funding, connections, or access to tools and training. The Enthusiast adds the encouragement and inspiration that motivates people to pursue their potential and persist through challenges.\n\nThey excel as scholarship providers, business mentors, development directors, and leaders of programs that invest in people\'s growth and potential. Their unique contribution is the ability to combine intellectual development with resource provision and inspirational support. The primary challenge they face is the tendency to over-invest in people who may not be ready to receive or use the investment well, leading to disappointment or resource waste. Learning to discern readiness and to provide appropriate levels of investment is crucial for their effectiveness.'
    },
    {
      name: 'The Benevolent Counselor (Erudite, Host, Lover)',
      description: 'The Benevolent Counselor offers wise counsel and healing, backed by the generous provision of resources to aid in restoration. This archetype combines the Erudite\'s commitment to understanding and wisdom, the Host\'s ability to provide resources and support, and the Lover\'s profound empathy and care for healing. They provide counsel that is not only wise and emotionally sensitive but also backed by practical resources that can make real change possible.\n\nThe integration of these gifts creates a comprehensive approach to helping others heal and grow. The Erudite provides the wisdom and understanding needed to offer sound counsel that addresses root issues. The Host contributes the resources and practical support needed to make healing and change possible, whether through financial assistance, referrals, or access to services. The Lover ensures that all counsel and support is delivered with genuine care and sensitivity to people\'s emotional needs.\n\nThey excel as therapists with resource networks, pastoral counselors, social service directors, and others who provide both counsel and practical assistance. Their unique contribution is the ability to offer help that is both wise and practical, addressing both emotional needs and tangible barriers to healing. The primary challenge they face is the emotional and financial drain of trying to meet both the counseling needs and resource needs of those they serve. Learning to set appropriate boundaries and to connect people with additional resources rather than trying to meet all needs personally is essential for sustainability.'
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
  commission: 'Acts 20:35: "It is more blessed to give than to receive."'
}

export default function HostPage() {
  return <GiftLayout gift={giftData} />
}
