

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { TreePine, BookOpen, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Erudite',
  subtitle: 'The Gift of Teaching',
  nextGift: { name: 'The Enthusiast', path: '/enthusiast' },
  prevGift: { name: 'The Servant of All', path: '/servant' },
  logoPath: '/The Erudite The Gift of the Teacher Logo.png',
  colors: {
    primary: 'bg-orange-800',
    secondary: 'bg-yellow-600',
    accent: 'bg-yellow-700',
    light: 'bg-orange-50',
    text: 'text-orange-900',
    gradient: 'from-orange-800 to-yellow-700'
  },
  metaphor: {
    title: 'The Ancient Oak',
    description: 'The Ancient Oak represents the deep-rooted wisdom and enduring strength of the teaching gift. Like an oak that grows slowly but stands for centuries, those with the gift of teaching develop profound understanding over time and become sources of reliable wisdom for generations.',
    icon: TreePine
  },
  profileSummary: 'The Erudite carries a divine hunger for truth and understanding, called to learn with rigor and share knowledge with clarity. They are driven by an insatiable curiosity and a commitment to intellectual honesty that makes them trusted sources of wisdom and insight.',
  foundationalVerses: [
    'Romans 12:7 - "If it is serving, then serve; if it is teaching, then teach."',
    '2 Timothy 2:15 - "Study to show yourself approved to God, a worker who does not need to be ashamed and who correctly handles the word of truth."'
  ],
  descriptiveWords: ['Analytical', 'Thorough', 'Patient', 'Precise', 'Knowledgeable', 'Insightful'],
  coreFramework: {
    question: 'Is this subject worthy of my intellectual energy?',
    questionDescription: 'The Erudite instinctively evaluates information and opportunities based on their intellectual merit and potential for deep understanding. They are selective about where they invest their mental energy, preferring depth over breadth.',
    energizer: 'Pursuit of Deep Understanding',
    energizerDescription: 'Erudites are energized by the process of learning, researching, and gaining mastery over complex subjects. They thrive in environments that value knowledge and intellectual rigor.',
    drive: 'Knowledge and Truth',
    driveDescription: 'They are compelled to seek truth through systematic study and to share their discoveries with others. Their greatest satisfaction comes from achieving deep understanding and helping others learn.'
  },
  strengths: [
    {
      title: 'Intellectual Rigor',
      description: 'They possess an exceptional commitment to thorough research and logical analysis that ensures their conclusions are well-founded and trustworthy.'
    },
    {
      title: 'Patient Teaching Ability',
      description: 'They have a natural gift for breaking down complex concepts and presenting them in ways that others can understand and apply.'
    },
    {
      title: 'Commitment to Accuracy',
      description: 'They are driven by a desire for precision and truth that makes them reliable sources of information and wisdom.'
    },
    {
      title: 'Deep Curiosity',
      description: 'They possess an insatiable hunger for learning that drives them to continuously expand their knowledge and understanding.'
    }
  ],
  challenges: [
    {
      title: 'Analysis Paralysis',
      description: 'Their desire for thoroughness can sometimes prevent them from taking action or making decisions in a timely manner.'
    },
    {
      title: 'Impatience with Shallow Thinking',
      description: 'They may become frustrated with others who don\'t share their commitment to intellectual rigor and deep analysis.'
    },
    {
      title: 'Tendency to Intellectualize Emotions',
      description: 'They may struggle to connect with others on an emotional level, preferring logical analysis over emotional processing.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'Thorough Analysis vs. Swift Intuition',
      description: 'The Erudite\'s primary drive is to "correctly handle the word of truth" by researching it exhaustively. This puts them in direct opposition to the Catalyst, who operates on swift, intuitive discernment and wants to act immediately on that insight. The Erudite sees the Catalyst as reckless, while the Catalyst sees the Erudite as unnecessarily slow.'
    },
    { 
      gift: 'Servant of All', 
      conflict: 'Prolonged Analysis vs. Decisive Action',
      description: 'The Erudite wants to ensure they have achieved a mastery-level understanding of a subject before acting. This creates friction with the Servant, who sees a practical job that needs to be done and is compelled to take decisive action. The Erudite\'s need to keep thinking feels like procrastination to the action-oriented Servant.'
    },
    { 
      gift: 'Enthusiast', 
      conflict: 'Quiet Contemplation vs. Enthusiastic Expression',
      description: 'To process information and gain understanding, the Erudite requires time and space for quiet, internal contemplation. This is the opposite of the Enthusiast, who processes ideas externally, through expressive conversation and relational brainstorming. The Erudite can feel drained and overwhelmed by the Enthusiast\'s energy, while the Enthusiast can feel shut out by the Erudite\'s silence.'
    },
    { 
      gift: 'Host', 
      conflict: 'Theoretical Exploration vs. Practical Investment',
      description: 'The Erudite finds deep joy in acquiring knowledge for its own sake, exploring theories and principles without a necessary real-world application. This can be a point of contention with the Host, who views time and energy as resources to be invested for a fruitful, practical outcome and may see theoretical exploration as a poor return on investment.'
    },
    { 
      gift: 'Strategist', 
      conflict: 'Comprehensive Analysis vs. Decisive Action',
      description: 'The Erudite\'s goal is to understand all the variables before committing to a course of action. The Strategist, while valuing data, is comfortable making a decisive move with 80% of the information to maintain momentum toward the goal. The Erudite\'s need for more data can feel like a roadblock to the Strategist.'
    },
    { 
      gift: 'Lover', 
      conflict: 'Head-Level Logic vs. Heart-Level Feeling',
      description: 'When faced with a problem, the Erudite\'s instinct is to deconstruct it with cool, dispassionate logic. This clashes with the Lover, who needs to approach the problem by first exploring and validating the heart-level feelings involved. The Erudite\'s logic can feel cold and dismissive to the Lover, while the Lover\'s feelings can seem like an irrelevant distraction to the Erudite.'
    }
  ],
  leadershipStyle: {
    title: 'Thoughtful Authority',
    description: 'Teaching-oriented leaders guide through expertise and careful analysis.',
    characteristics: ['Knowledge-Based Authority', 'Methodical Planning', 'Educational Leadership', 'Research-Driven Decisions', 'Intellectual Mentoring']
  },
  interactions: [
    'Respect their need for time to think and research before making decisions.',
    'Value their expertise and seek their input on complex matters.',
    'Don\'t rush them into quick decisions; they need time to analyze properly.',
    'Appreciate their commitment to accuracy and thoroughness.'
  ],
  archetypes: [
    {
      name: 'The Apex Visionary (Catalyst, Erudite, Strategist)',
      description: 'The Apex Visionary is the ultimate architect of transformation. This individual embodies a powerful and often intimidating fusion of revolutionary insight, intellectual rigor, and strategic execution. They are not content to merely challenge the status quo (Catalyst); they must first deconstruct it with exhaustive research to prove its flaws (Erudite), and then design a comprehensive, long-range, and brilliant plan to replace it (Strategist). Their personality is marked by an intense, almost sacred drive to create systems, movements, and institutions that are not just effective, but are built on a foundation of unimpeachable truth and logic. They are the person who can see the fatal flaw in a century-old tradition, spend a year in the archives proving their case, and emerge with a ten-year plan for a new, superior model.\n\nThe inner world of the Apex Visionary is a constant, high-stakes negotiation between three powerful core questions. The Catalyst\'s drive asks, "What is the truth that will unlock transformation here?" This intuitive spark is immediately handed off to the Erudite, who rigorously vets it by asking, "Is this concept intellectually sound and worthy of my energy?" Only when a truth has been thoroughly validated can the Strategist engage with its core question: "Where are we going, and what is the absolute best way to get there?" This internal process makes them deliberate and incredibly thorough. They cannot act without a clear "why," a validated "what," and a brilliant "how."\n\nThis potent combination makes them natural founders of universities, think tanks, and revolutionary movements. They lead not through personal charisma but through the undeniable power of their vision and the clarity of their plan. However, their greatest challenge lies in the gap between their grand designs and the messy reality of human emotion. Their combined tendency toward the Catalyst\'s harsh judgment, the Erudite\'s intellectual pride, and the Strategist\'s focus on the plan over people can make them seem aloof, impatient, or disconnected. Their life\'s journey is to learn to temper their powerful vision with grace, recognizing that the most brilliant plan is useless if it fails to win the hearts of the people it is meant to serve.'
    },
    {
      name: 'The Principled Reformer (Catalyst, Erudite, Servant)',
      description: 'The Principled Reformer is a potent blend of intellectual fire and humble, meticulous work. This individual carries the Catalyst\'s unyielding drive for truth and transformation, but this passion is disciplined by the Erudite\'s demand for accuracy and then given hands and feet by the Servant\'s compulsion for tangible action. They are not the revolutionary who merely shouts from the soapbox; they are the one who has already written the well-researched manifesto, and is now quietly organizing the supply lines, printing the pamphlets, and ensuring the work of change gets done with excellence. Their personality is a fascinating mix of visionary courage and conscientious diligence.\n\nThe harmony of these gifts resolves a key point of tension. The Erudite\'s inclination toward "prolonged analysis" and the Catalyst\'s "swift intuition" are brought into a productive rhythm by the Servant\'s grounding question: "What needs to be done, and who is doing it?" This forces their big ideas to become practical. They are compelled to test their theories in the real world, to see if their principles can withstand the friction of reality. This makes their reforms exceptionally robust and sustainable. They don\'t just deconstruct a broken system; they simultaneously build a better, more practical one in its place, often through their own tireless effort.\n\nTheir unique contribution is to embody principled change. They inspire others not through soaring rhetoric, but through the integrity of their work and the clarity of their thought. They are the investigative journalist who not only exposes corruption (Catalyst/Erudite) but also creates a non-profit to help the victims (Servant). Their challenge is a vulnerability to burnout and a martyrdom complex. The weight of knowing what\'s wrong (Catalyst), feeling the responsibility to research it fully (Erudite), and being compelled to do the work themselves (Servant) can be crushing. Learning to delegate and to trust others to share the load is critical for their long-term effectiveness.'
    },
    {
      name: 'The Scholarly Investor (Catalyst, Erudite, Host)',
      description: 'The Scholarly Investor is a revolutionary with a portfolio. This archetype combines the Catalyst\'s drive to uproot and transform with the Erudite\'s analytical rigor and the Host\'s genius for stewarding and multiplying resources. They see a broken world not just as a problem to be solved, but as an opportunity for strategic investment. Their core motivation is to identify transformative, truth-based ideas and then provide the capital and structure needed to bring them to scale. They are the venture philanthropist who doesn\'t just write checks, but performs intense due diligence to find the most innovative non-profits, funding the ones with the most disruptive and well-researched models for change.\n\nThe internal dynamic of this archetype is one of validation and provision. The Catalyst\'s intuitive hit—"This is the truth that will change everything!"—is immediately subjected to the Erudite\'s scrutiny: "Is this idea sound? Is the data valid? Is this worthy of investment?" Once the idea passes this intellectual stress test, the Host\'s mind takes over, asking, "How can we steward our resources to give this idea the greatest possible impact?" This process prevents the impulsive risk-taking of a pure Catalyst and grounds their revolutionary zeal in prudent, well-researched financial strategy. They are the "Resourced Revolutionary" and "Wise Investor" combined into a single, powerful force for change.\n\nTheir leadership style is that of an empowering benefactor. They create opportunities for others by funding scholarships, research grants, and start-ups that align with their vision for a better future. Their challenge lies in the Host\'s potential for "controlling generosity." They must learn to release control, to trust the leaders they invest in, and to avoid micromanaging the projects they fund. Their highest calling is to become a cheerful giver whose investments are guided by validated truth, empowering others to build the new world they so clearly envision.'
    },
    {
      name: 'The Insightful Inspirer (Catalyst, Erudite, Enthusiast)',
      description: 'The Insightful Inspirer is a rare and powerful communicator who bridges the worlds of profound truth and human connection. This individual possesses the Catalyst\'s discerning eye for what is true and transformative, the Erudite\'s ability to understand and articulate complex ideas with clarity, and the Enthusiast\'s magnetic gift for rallying and inspiring people. They are the "Rallying Reformer" and the "Engaging Professor" combined, capable of taking a difficult, even disruptive, truth and framing it within a narrative of hope and possibility that people are excited to be a part of.\n\nThe synergy of these gifts creates a remarkable communication style. The raw, often harsh, truth of the Catalyst is filtered through the Erudite\'s patient and logical framework, making it understandable rather than just confrontational. Then, the Enthusiast infuses this well-reasoned message with infectious optimism and relational warmth. The result is a person who can stand before a crowd, call out a deep-seated problem (Catalyst), explain its root causes with brilliant clarity (Erudite), and then paint a compelling picture of a better future that makes everyone want to sign up for the journey (Enthusiast). They answer the core questions of their audience simultaneously: providing the truth the Catalyst craves, the substance the Erudite respects, and the bond the Enthusiast needs.\n\nThey are natural thought leaders, keynote speakers, and movement builders. Their unique gift is to make wisdom accessible and truth attractive. The primary tension they must manage is between the Catalyst\'s drive for "raw truth" and the Enthusiast\'s desire for "positive harmony." This can create an internal struggle between saying what needs to be said and maintaining relational peace. When they learn to hold this tension, they become masters of timing and tone, knowing when to challenge and when to encourage. Their greatest pitfall is the Enthusiast\'s vulnerability to a "superstar persona," where the affirmation they receive for their gifts becomes more important than the truth they are called to deliver. Humility is the anchor that keeps their powerful gift pure.'
    },
    {
      name: 'The Compassionate Sage (Catalyst, Erudite, Lover)',
      description: 'The Compassionate Sage embodies a beautiful and often internally tense harmony of truth and grace. This archetype is driven by the Catalyst\'s relentless pursuit of transformative truth and the Erudite\'s hunger for deep understanding, but both of these intense drives are filtered through the Lover\'s profound empathy and sensitivity to the human heart. They are compelled to speak the truth, but they are acutely aware of the pain that truth can cause. This makes them uniquely equipped to be healers of the deepest wounds, offering counsel that is both unflinchingly honest and unconditionally loving.\n\nThis archetype is the living resolution to one of the most significant points of contention in the motivational framework: the clash between the Catalyst\'s "brutal honesty" and the Lover\'s need for "emotional safety." The Compassionate Sage does not choose one over the other; they integrate them. Their process involves first discerning the truth of a situation with visionary clarity (Catalyst), then understanding its complexities with intellectual rigor (Erudite), and finally, prayerfully considering how to communicate that truth in a way that honors and protects the heart of the recipient (Lover). They instinctively know that for truth to be truly healing, it must be delivered in a vessel of love.\n\nThey are the "Compassionate Challenger" and the "Wise Counselor" in one person. They excel as therapists, spiritual directors, and trusted mentors who are sought out for their ability to navigate life\'s most painful and complex issues. Their presence creates a rare environment of psychological safety where people feel they can confront their deepest flaws without fear of judgment. The primary challenge for the Compassionate Sage is emotional exhaustion. Bearing the weight of others\' pain (Lover) while wrestling with hard truths (Catalyst/Erudite) can lead to "emotional overwhelm." Establishing strong personal boundaries and practices of self-care is not a luxury for them; it is essential for their survival and continued effectiveness.'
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
      name: 'The Faithful Steward (Servant, Host, Erudite)',
      description: 'The Faithful Steward is dedicated to managing and multiplying resources with profound diligence, wisdom, and meticulous attention to detail. This archetype combines the Servant\'s commitment to excellent work and practical action, the Host\'s ability to generate and steward resources, and the Erudite\'s intellectual rigor and analytical thinking. They approach resource management as both a practical discipline and an intellectual pursuit, ensuring that every decision is both well-researched and carefully executed.\n\nThe integration of these gifts creates a powerful approach to stewardship. The Servant provides the work ethic and attention to detail needed for excellent resource management, ensuring that nothing is wasted and everything is handled with care. The Host provides the insight into resource multiplication and strategic allocation, understanding how to make resources grow and serve their intended purposes. The Erudite adds the analytical framework and research discipline needed to make informed decisions and understand the broader implications of resource management choices.\n\nThey excel as financial managers, operations directors, research administrators, and leaders of organizations that require both careful resource stewardship and intellectual depth. Their unique contribution is the ability to manage resources with both practical excellence and intellectual rigor. The primary challenge they face is the potential for over-analysis and perfectionism, where the desire to thoroughly understand and perfectly execute can lead to delays or missed opportunities. Learning to balance thoroughness with timely action is crucial for their effectiveness.'
    },
    {
      name: 'The Affectionate Counselor (Enthusiast, Lover, Erudite)',
      description: 'The Affectionate Counselor creates a safe and uplifting space where deep empathy is paired with wise, insightful counsel. This archetype combines the Enthusiast\'s gift for building positive relationships and encouraging others, the Lover\'s profound empathy and emotional sensitivity, and the Erudite\'s commitment to understanding and wisdom. They provide counseling and support that is both emotionally nurturing and intellectually sound.\n\nThe synergy of these gifts creates a unique counseling style. The Enthusiast provides the relational warmth and positive energy that makes people feel welcomed and valued, creating an environment where people want to open up and engage. The Lover provides the deep empathy and emotional sensitivity needed to truly understand and connect with people\'s pain and struggles. The Erudite adds the wisdom and analytical thinking needed to provide counsel that is not only caring but also intellectually sound and helpful.\n\nThey excel as therapists, counselors, spiritual directors, and support group leaders. Their unique contribution is the ability to provide counsel that is both emotionally supportive and intellectually valuable. The primary challenge they face is emotional overwhelm from taking on too much of others\' pain while also feeling responsible for providing perfect counsel. Learning to maintain appropriate boundaries while providing excellent care is essential for their long-term effectiveness and emotional health.'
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
      name: 'The Prudent Mentor (Erudite, Host, Enthusiast)',
      description: 'The Prudent Mentor wisely invests in the potential of others, providing both the resources and the inspiration needed for them to flourish. This archetype combines the Erudite\'s commitment to understanding and teaching, the Host\'s ability to provide and steward resources, and the Enthusiast\'s gift for inspiring and encouraging others. They invest in people\'s development through both intellectual input and resource provision, creating opportunities for others to grow and succeed.\n\nThe synergy of these gifts creates a powerful mentoring approach. The Erudite provides the knowledge base and teaching framework needed to help others develop intellectually and professionally. The Host contributes the resources and opportunities needed to support people\'s growth, whether through funding, connections, or access to tools and training. The Enthusiast adds the encouragement and inspiration that motivates people to pursue their potential and persist through challenges.\n\nThey excel as scholarship providers, business mentors, development directors, and leaders of programs that invest in people\'s growth and potential. Their unique contribution is the ability to combine intellectual development with resource provision and inspirational support. The primary challenge they face is the tendency to over-invest in people who may not be ready to receive or use the investment well, leading to disappointment or resource waste. Learning to discern readiness and to provide appropriate levels of investment is crucial for their effectiveness.'
    },
    {
      name: 'The Benevolent Counselor (Erudite, Host, Lover)',
      description: 'The Benevolent Counselor offers wise counsel and healing, backed by the generous provision of resources to aid in restoration. This archetype combines the Erudite\'s commitment to understanding and wisdom, the Host\'s ability to provide resources and support, and the Lover\'s profound empathy and care for healing. They provide counsel that is not only wise and emotionally sensitive but also backed by practical resources that can make real change possible.\n\nThe integration of these gifts creates a comprehensive approach to helping others heal and grow. The Erudite provides the wisdom and understanding needed to offer sound counsel that addresses root issues. The Host contributes the resources and practical support needed to make healing and change possible, whether through financial assistance, referrals, or access to services. The Lover ensures that all counsel and support is delivered with genuine care and sensitivity to people\'s emotional needs.\n\nThey excel as therapists with resource networks, pastoral counselors, social service directors, and others who provide both counsel and practical assistance. Their unique contribution is the ability to offer help that is both wise and practical, addressing both emotional needs and tangible barriers to healing. The primary challenge they face is the emotional and financial drain of trying to meet both the counseling needs and resource needs of those they serve. Learning to set appropriate boundaries and to connect people with additional resources rather than trying to meet all needs personally is essential for sustainability.'
    }
  ],
  commission: 'Matthew 28:19-20: "Go therefore and make disciples of all nations... teaching them to observe all that I have commanded you."'
}

export default function EruditePage() {
  return <GiftLayout gift={giftData} />
}
