

'use client'

import { motion } from 'framer-motion'
import { GiftLayout } from '@/components/gift-layout'
import { Heart, Shield, Users, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const giftData = {
  name: 'The Lover',
  subtitle: 'The Gift of Mercy',
  nextGift: { name: 'The Catalyst', path: '/catalyst' },
  prevGift: { name: 'The Strategist', path: '/strategist' },
  logoPath: '/The Lover The Gift of Mercy Logo.png',
  colors: {
    primary: 'bg-purple-400',
    secondary: 'bg-purple-500',
    accent: 'bg-purple-600',
    light: 'bg-purple-50',
    text: 'text-purple-900',
    gradient: 'from-purple-400 to-purple-600'
  },
  metaphor: {
    title: 'The Heart',
    description: 'The heart represents the life-giving center of compassion and emotional healing. Like the physical heart that pumps life-sustaining blood throughout the body, those with the gift of mercy circulate love, empathy, and healing throughout their communities, bringing emotional health and restoration.',
    icon: Heart
  },
  profileSummary: 'The Lover carries a divine heart that beats with compassion for the suffering and wounded, bringing healing presence wherever pain exists. They are natural empaths and healers, driven by an overwhelming desire to comfort, protect, and restore those who are hurting.',
  foundationalVerses: [
    'Romans 12:8 - "If it is to show mercy, do it cheerfully."',
    'Blessed are the merciful, for they will be shown mercy." - Matthew 5:7'
  ],
  descriptiveWords: ['Empathetic', 'Accepting', 'Nurturing', 'Rescuing', 'Gentle', 'Patient'],
  coreFramework: {
    question: 'Is this a safe place for the heart?',
    questionDescription: 'The Lover instinctively evaluates situations based on their emotional safety and the potential for healing or harm. They are naturally attuned to the emotional climate and the needs of hurting hearts.',
    energizer: 'Emotional Safety',
    energizerDescription: 'Lovers are energized by environments where people feel safe to be vulnerable and where emotional healing is valued. They thrive when they can provide comfort and see hearts restored.',
    drive: 'Compassionate Healing',
    driveDescription: 'They are compelled to bring comfort, healing, and emotional restoration to those who are suffering. Their greatest joy comes from seeing wounded hearts find peace and wholeness.'
  },
  strengths: [
    {
      title: 'Deep Empathy',
      description: 'They possess an extraordinary ability to understand and share in the emotions of others, creating profound connections and offering genuine comfort.'
    },
    {
      title: 'Healing Presence',
      description: 'They have a natural gift for creating safe emotional spaces where people can process pain and begin to heal from their wounds.'
    },
    {
      title: 'Unconditional Acceptance',
      description: 'They excel at offering love and acceptance without judgment, helping others feel valued and worthy regardless of their circumstances.'
    },
    {
      title: 'Protective Instincts',
      description: 'They are naturally driven to protect others from emotional harm and to intervene when they see injustice or cruelty.'
    }
  ],
  challenges: [
    {
      title: 'Emotional Overwhelm',
      description: 'Their deep empathy can lead them to absorb others\' pain to an unhealthy degree, resulting in emotional exhaustion and burnout.'
    },
    {
      title: 'Difficulty with Boundaries',
      description: 'Their desire to help everyone can make it challenging for them to set healthy limits and protect their own emotional well-being.'
    },
    {
      title: 'Avoidance of Necessary Confrontation',
      description: 'Their preference for harmony and emotional safety can lead them to avoid necessary but difficult conversations or decisions.'
    }
  ],
  contentions: [
    { 
      gift: 'Catalyst', 
      conflict: 'Emotional Safety vs. Brutal Honesty',
      description: 'The Lover\'s core drive is to create a safe harbor for the heart. This is in profound conflict with the Catalyst, who is driven to speak what they see as transformative truth, even if it is brutally honest and emotionally disruptive. The Lover experiences the Catalyst\'s communication as a painful attack, while the Catalyst sees the Lover\'s need for safety as an obstacle to truth.'
    },
    { 
      gift: 'Servant of All', 
      conflict: 'Emotional Presence vs. Tangible Help',
      description: 'The Lover shows care by offering a quiet, empathetic, and validating emotional presence. This can be misunderstood by the Servant, whose instinct is to show care by getting busy and providing tangible help. The Lover can feel that the Servant is avoiding true intimacy by focusing on tasks, while the Servant can feel that simply "being present" is unproductive.'
    },
    { 
      gift: 'Erudite', 
      conflict: 'Heart-Level Feeling vs. Head-Level Logic',
      description: 'When faced with a problem, the Lover needs to explore and validate the emotions involved first. This is the opposite of the Erudite, who wants to bypass the "messy" emotions to logically analyze the root cause of the problem. The Lover feels unheard and dismissed by the Erudite\'s logic, while the Erudite can be frustrated by what seems like the Lover\'s irrationality.'
    },
    { 
      gift: 'Enthusiast', 
      conflict: 'Deep Empathy vs. Uplifting Cheer',
      description: 'The Lover\'s gift is to enter into another\'s pain and offer a comforting presence that validates the depth of that emotion. This can clash with the Enthusiast, whose instinct is to immediately try to cheer the person up and move them toward a positive outlook. The Enthusiast\'s well-intentioned cheerfulness can feel like a deep dismissal of the Lover\'s real feelings.'
    },
    { 
      gift: 'Host', 
      conflict: 'Individual Care vs. Collective Stewardship',
      description: 'The Lover\'s heart is moved by the acute pain of a single individual, compelling them to direct care and resources toward that specific need. This can conflict with the Host, who is wired to think strategically about stewarding resources for the greatest good of the entire group, not just one person.'
    },
    { 
      gift: 'Strategist', 
      conflict: 'People\'s Feelings vs. The Plan\'s Progress',
      description: 'For the Lover, the emotional state of the team is a primary concern. They will want to pause progress to address hurt feelings or relational strife. This can be a major source of friction with the Strategist, who is focused on goal achievement and may view the Lover\'s need to process feelings as an unnecessary and frustrating delay to the plan.'
    }
  ],
  leadershipStyle: {
    title: 'Compassionate Shepherd',
    description: 'Mercy-oriented leaders guide through empathy and emotional healing.',
    characteristics: ['Empathetic Leadership', 'Healing-Focused', 'Protective Care', 'Emotional Intelligence', 'Restorative Justice']
  },
  interactions: [
    'Create emotionally safe environments where they can be vulnerable without judgment.',
    'Appreciate their gift for understanding and comforting others in pain.',
    'Help them maintain healthy boundaries and avoid emotional overwhelm.',
    'Support them in learning to balance mercy with necessary accountability.'
  ],
  archetypes: [
    {
      name: 'The Compassionate Sage (Catalyst, Erudite, Lover)',
      description: 'The Compassionate Sage embodies a beautiful and often internally tense harmony of truth and grace. This archetype is driven by the Catalyst\'s relentless pursuit of transformative truth and the Erudite\'s hunger for deep understanding, but both of these intense drives are filtered through the Lover\'s profound empathy and sensitivity to the human heart. They are compelled to speak the truth, but they are acutely aware of the pain that truth can cause. This makes them uniquely equipped to be healers of the deepest wounds, offering counsel that is both unflinchingly honest and unconditionally loving.\n\nThis archetype is the living resolution to one of the most significant points of contention in the motivational framework: the clash between the Catalyst\'s "brutal honesty" and the Lover\'s need for "emotional safety." The Compassionate Sage does not choose one over the other; they integrate them. Their process involves first discerning the truth of a situation with visionary clarity (Catalyst), then understanding its complexities with intellectual rigor (Erudite), and finally, prayerfully considering how to communicate that truth in a way that honors and protects the heart of the recipient (Lover). They instinctively know that for truth to be truly healing, it must be delivered in a vessel of love.\n\nThey are the "Compassionate Challenger" and the "Wise Counselor" in one person. They excel as therapists, spiritual directors, and trusted mentors who are sought out for their ability to navigate life\'s most painful and complex issues. Their presence creates a rare environment of psychological safety where people feel they can confront their deepest flaws without fear of judgment. The primary challenge for the Compassionate Sage is emotional exhaustion. Bearing the weight of others\' pain (Lover) while wrestling with hard truths (Catalyst/Erudite) can lead to "emotional overwhelm." Establishing strong personal boundaries and practices of self-care is not a luxury for them; it is essential for their survival and continued effectiveness.'
    },
    {
      name: 'The Protective Visionary (Catalyst, Strategist, Lover)',
      description: 'The Protective Visionary is a leader who weds transformative vision with a shepherd\'s heart. This archetype carries the Catalyst\'s passion to challenge brokenness and the Strategist\'s clarity to build a better future, but both of these powerful drives are deeply tempered by the Lover\'s profound compassion for people. They are compelled to lead others toward a new destination, but they are unwilling to sacrifice the well-being of the flock for the sake of the journey. Their leadership is marked by a rare combination of decisive courage and gentle care.\n\nThis blend creates a leader who holds two critical questions in constant, sacred tension: the Strategist\'s "Where are we going, and what\'s the best way to get there?" and the Lover\'s "Is this a safe place for the heart?" The Catalyst\'s drive for transformation provides the energy and urgency, but the Lover\'s influence ensures that the pace and process honor human dignity. They are compelled to create change, but not at the expense of breaking people. This makes them exceptional leaders during times of organizational transition, merger, or crisis, where both bold leadership and pastoral care are required.\n\nThey are the "Wise Shepherd" and the "Compassionate Strategist" combined. They excel as senior pastors, non-profit directors, and leaders of teams facing difficult circumstances. Their unique gift is the ability to lead with both clarity and compassion, providing direction without abandoning empathy. The primary challenge for the Protective Visionary is the potential for decision paralysis. The Lover\'s concern for everyone\'s well-being can conflict with the Catalyst\'s urgency for change, creating an internal gridlock where they struggle to act decisively. Learning to make hard decisions while maintaining a shepherd\'s heart—to be both tender and tough—is their lifelong journey. Their greatest strength becomes their greatest weakness when their desire to protect everyone prevents them from making the difficult but necessary choices that leadership requires.'
    },
    {
      name: 'The Wise Shepherd (Erudite, Strategist, Lover)',
      description: 'The Wise Shepherd is a leader who combines profound wisdom and clear planning with deep, pastoral care for their team. This archetype integrates the Erudite\'s commitment to understanding and wisdom, the Strategist\'s gift for clear direction and planning, and the Lover\'s profound empathy and care for people\'s well-being. They lead with both intellectual depth and emotional intelligence, providing direction that is both strategically sound and humanely delivered.\n\nThe harmony of these gifts creates a leadership style that is both effective and caring. The Erudite provides the wisdom and understanding needed to make sound decisions and provide valuable guidance. The Strategist creates clear plans and direction, ensuring that the team knows where they\'re going and how to get there. The Lover ensures that all leadership decisions consider the impact on people\'s hearts and well-being, creating an environment where people feel both directed and cared for.\n\nThey excel as senior pastors, non-profit directors, department heads, and leaders of teams that require both clear direction and careful attention to people\'s needs. Their unique contribution is the ability to lead with both wisdom and compassion, providing guidance that is both strategically sound and emotionally intelligent. The primary challenge they face is the potential for decision paralysis when the Lover\'s concern for people\'s feelings conflicts with the need to make difficult but necessary decisions. Learning to make tough choices while maintaining care and compassion is their ongoing leadership challenge.'
    },
    {
      name: 'The Tender Provider (Servant, Host, Lover)',
      description: 'The Tender Provider expresses deep compassion by tirelessly working and generously giving to meet the tangible needs of the hurting. This archetype combines the Servant\'s commitment to practical work and hands-on help, the Host\'s ability to provide resources and generous support, and the Lover\'s profound empathy and care for people\'s emotional well-being. They provide care that addresses both practical needs and emotional healing.\n\nThe harmony of these gifts creates a comprehensive approach to caregiving that is both practically effective and emotionally nurturing. The Servant provides the work ethic and practical skills needed to meet real, tangible needs with excellence. The Host contributes the resources and generosity that ensure adequate provision and support. The Lover adds the emotional sensitivity and empathy that makes all service feel genuinely caring and personally meaningful. Together, they create environments where people experience both practical help and emotional healing.\n\nThey excel as social workers, care coordinators, support service providers, and leaders of programs that serve vulnerable populations. Their unique contribution is the ability to provide comprehensive care that addresses both practical needs and emotional well-being. The primary challenge they face is emotional and physical exhaustion from trying to meet both the practical and emotional needs of those they serve. Developing sustainable self-care practices and learning to build support networks is essential for their long-term effectiveness.'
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
      name: 'The Compassionate Builder (Catalyst, Servant, Lover)',
      description: 'The Compassionate Builder is driven by a powerful combination of transformative vision, practical action, and deep empathy for human need. This archetype sees what is broken in the world, feels the pain it causes, and is compelled to physically build tangible solutions that address both the systemic issues and the human suffering they create. They embody the principle that true compassion requires both feeling deeply and acting decisively to create lasting change.\n\nThe integration of these three gifts creates a unique approach to addressing societal problems. The Catalyst identifies the root causes of suffering and injustice, the Lover feels deeply for those who are affected, and the Servant provides the practical skills and work ethic needed to build actual solutions. They are the ones who see homelessness and don\'t just feel bad about it or donate money—they research the systemic causes, feel the pain of those affected, and then personally get involved in building transitional housing programs.\n\nTheir contribution is characterized by solutions that are both systemically sound and deeply humane. They build organizations, programs, and initiatives that address root causes while treating people with dignity and care. The primary challenge they face is the emotional and physical toll of carrying both the vision for change and the practical responsibility for implementation while also bearing the emotional weight of those they serve. Learning to build sustainable systems and share the load with others is crucial for their long-term effectiveness.'
    },
    {
      name: 'The Resourced Healer (Catalyst, Host, Lover)',
      description: 'The Resourced Healer is driven by a powerful combination of transformative vision, generous provision, and deep compassion for human suffering. This archetype identifies the root causes of pain and brokenness in the world and then builds and funds the institutions necessary for healing and restoration. They understand that true healing requires both addressing systemic causes of suffering and providing the resources and care needed for individual restoration.\n\nThe integration of these three gifts creates a unique approach to addressing human need. The Catalyst provides the insight to see what is truly causing harm and what needs to change, the Host provides the resources and institutional framework needed to create lasting solutions, and the Lover ensures that all efforts are grounded in genuine care for human dignity and well-being. They are the ones who build hospitals, establish healing centers, and create endowments for programs that address both individual trauma and systemic injustice.\n\nTheir contribution is characterized by comprehensive approaches to healing that address both immediate needs and root causes. They build institutions that are both well-funded and deeply compassionate, creating environments where true restoration can take place. The primary challenge they face is the emotional toll of seeing clearly the depth of human suffering while bearing the responsibility for building adequate responses. They must learn to balance their deep empathy with the strategic thinking required for institutional leadership, ensuring that their compassion leads to effective action rather than overwhelming emotion.'
    },
    {
      name: 'The Wise Caretaker (Erudite, Servant, Lover)',
      description: 'The Wise Caretaker provides care that is not only compassionate and practical but also deeply wise and discerning. This archetype combines the Erudite\'s commitment to understanding and wisdom, the Servant\'s dedication to practical service and hands-on help, and the Lover\'s profound empathy and emotional sensitivity. They provide care that addresses not only immediate needs but also underlying issues, offering help that is both practically effective and emotionally nurturing.\n\nThe harmony of these gifts creates a comprehensive approach to caregiving. The Erudite provides the wisdom and discernment needed to understand the deeper issues behind surface problems and to offer counsel that addresses root causes. The Servant ensures that care includes practical, tangible help that meets real needs and makes a meaningful difference. The Lover adds the emotional sensitivity and empathy that makes care feel genuinely compassionate and personally meaningful.\n\nThey excel as healthcare providers, social workers, pastoral care providers, and others in helping professions that require both practical competence and emotional intelligence. Their unique contribution is the ability to provide care that is both wise and compassionate, addressing both practical needs and emotional well-being. The primary challenge they face is emotional exhaustion from carrying both the intellectual responsibility for understanding complex problems and the emotional weight of others\' pain. Developing sustainable self-care practices and appropriate boundaries is essential for their long-term effectiveness.'
    },
    {
      name: 'The Benevolent Counselor (Erudite, Host, Lover)',
      description: 'The Benevolent Counselor offers wise counsel and healing, backed by the generous provision of resources to aid in restoration. This archetype combines the Erudite\'s commitment to understanding and wisdom, the Host\'s ability to provide resources and support, and the Lover\'s profound empathy and care for healing. They provide counsel that is not only wise and emotionally sensitive but also backed by practical resources that can make real change possible.\n\nThe integration of these gifts creates a comprehensive approach to helping others heal and grow. The Erudite provides the wisdom and understanding needed to offer sound counsel that addresses root issues. The Host contributes the resources and practical support needed to make healing and change possible, whether through financial assistance, referrals, or access to services. The Lover ensures that all counsel and support is delivered with genuine care and sensitivity to people\'s emotional needs.\n\nThey excel as therapists with resource networks, pastoral counselors, social service directors, and others who provide both counsel and practical assistance. Their unique contribution is the ability to offer help that is both wise and practical, addressing both emotional needs and tangible barriers to healing. The primary challenge they face is the emotional and financial drain of trying to meet both the counseling needs and resource needs of those they serve. Learning to set appropriate boundaries and to connect people with additional resources rather than trying to meet all needs personally is essential for sustainability.'
    },
    {
      name: 'The Protective Architect (Strategist, Servant, Lover)',
      description: 'The Protective Architect builds great things while ensuring the process is practical, excellent, and deeply humane. This archetype combines the Strategist\'s gift for long-term planning and vision, the Servant\'s commitment to practical work and excellence, and the Lover\'s deep care for people\'s well-being and dignity. They create systems and projects that are not only well-designed and excellently executed but also considerate of human needs and feelings.\n\nThe integration of these gifts creates a unique approach to building and development that prioritizes both results and relationships. The Strategist provides the vision and planning that ensures projects serve long-term purposes and are well-designed. The Servant adds the practical skills and work ethic needed for excellent execution and attention to detail. The Lover ensures that throughout the process, people are treated with dignity and care, and that the final result serves human flourishing. Together, they build things that are both excellent and humane.\n\nThey excel as construction managers, program directors, development specialists, and leaders of projects that significantly impact people\'s lives. Their unique contribution is the ability to create excellent results while maintaining care for everyone involved in the process. The primary challenge they face is the potential tension between the Strategist\'s drive for efficiency and the Lover\'s concern for people\'s comfort, which can slow progress or create internal conflict. Learning to balance excellence with empathy and efficiency with care is their ongoing challenge.'
    },
    {
      name: 'The Benevolent Leader (Strategist, Host, Lover)',
      description: 'The Benevolent Leader leads with a clear vision for success while generously providing for and protecting the people on the journey. This archetype combines the Strategist\'s gift for vision and direction, the Host\'s ability to provide resources and support, and the Lover\'s deep care for people\'s well-being and protection. They create leadership environments where people feel both directed toward meaningful goals and cared for as individuals.\n\nThe harmony of these gifts creates a leadership style that is both effective and nurturing. The Strategist provides the vision and planning that gives people confidence in the direction and meaning of their work. The Host contributes the resources and provision that ensure people have what they need to succeed and feel supported. The Lover adds the emotional intelligence and care that ensures people feel valued and protected throughout the journey. Together, they create organizations where people thrive both professionally and personally.\n\nThey excel as senior leaders, executive directors, department heads, and leaders of organizations where both results and relationships matter. Their unique contribution is the ability to achieve significant results while maintaining high levels of care and support for team members. The primary challenge they face is the potential for the Lover\'s desire to protect everyone from difficulty to conflict with the Strategist\'s need to make tough decisions for long-term success. Learning to balance protection with appropriate challenge and individual care with organizational needs is their ongoing leadership development.'
    }
  ],
  commission: 'Luke 6:36: "Be merciful, just as your Father is merciful."'
}

export default function LoverPage() {
  return <GiftLayout gift={giftData} />
}
