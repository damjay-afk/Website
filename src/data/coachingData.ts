import { BurnoutStage, PillarData, CaseStudy, CoachingProgram } from "../types";

export const SADIQ_BIO = {
  name: "Sadiq",
  title: "Creator of The Lean Thinking Method & Executive Mindset Architect",
  tagline: "Bridging the Personal Disparity Gap for Leaders, Founders, and High-Impact Executives.",
  summary:
    "Sadiq is an internationally recognized performance architect and executive coach. Integrating cutting-edge principles from cognitive psychology, neuro-linguistic programming (NLP), and lean systems engineering, Sadiq helps leaders eliminate mental friction, break free from the Burnout-Stagnation Loop, and engineer geometric career growth.",
  credentials: [
    "Creator of The Lean Thinking Method™",
    "Pioneer of The Burnout-Stagnation Loop & Intervention Protocol",
    "Specialist in Neuro-Linguistic Programming (NLP) & Decision Architecture",
    "350+ Senior Executives & Founders Coached Globally",
    "$45M+ Aggregate Enterprise & Career Value Created",
  ],
  quote: "Success is not created by adding more effort to a broken system. It is achieved by eliminating invisible friction until peak velocity becomes your default state.",
};

export const BURNOUT_STAGNATION_STAGES: BurnoutStage[] = [
  {
    id: 1,
    title: "Stage 1: Over-Exertion & Hidden Friction",
    subtitle: "High operational effort with diminishing marginal returns.",
    symptoms: [
      "Working 60+ hour weeks while core strategic goals remain stationary",
      "Slight decline in mental sharp-focus around mid-afternoon",
      "Compensating for process gaps through brute-force willpower",
      "Feeling constantly busy without a clear sense of high-value yield",
    ],
    cognitiveImpact: "Pre-frontal cortex over-stimulation leads to micro energy leaks and subtle focus dilution.",
    neuroTrigger: "Dopamine desensitization from constant micro-task completion without macro breakthroughs.",
    intervention: {
      title: "The Friction Elimination Sprint",
      description: "Audit all active inputs and ruthlessly purge or delegate the bottom 80% of energy-draining operational tasks.",
      keyActions: [
        "Perform a 72-hour Cognitive Energy Audit",
        "Implement hard single-tasking constraint blocks",
        "Re-anchor personal identity from 'Doer' to 'Strategic Architect'",
      ],
    },
    color: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
  },
  {
    id: 2,
    title: "Stage 2: Cognitive Fatigue & Decision Paralysis",
    subtitle: "Loss of strategic elevation; survival via reactive firefighting.",
    symptoms: [
      "Indecision or second-guessing high-stakes career choices",
      "Brain fog when trying to map 12-to-36 month strategic growth",
      "Emotional reactivity to daily fires and unexpected disruptions",
      "Creeping sense that current trajectory is unsustainable",
    ],
    cognitiveImpact: "Executive dysfunction due to decision overload and elevated cortisol levels.",
    neuroTrigger: "Amygdala hijacking of strategic reasoning pathways under chronic low-grade stress.",
    intervention: {
      title: "Decision Protocol Overhaul & Cognitive Decompression",
      description: "Establish automated decision matrices using NLP anchor reframing to eliminate low-leverage choices.",
      keyActions: [
        "Deploy the 2-Choice Forced Matrix for daily choices",
        "Institute 90-minute uninterrupted deep strategy blocks",
        "Utilize NLP sub-modality shifting to disarm chronic anxiety",
      ],
    },
    color: "from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-400",
  },
  {
    id: 3,
    title: "Stage 3: Emotional Stagnation & Disconnection",
    subtitle: "Flatlining ambition; routine survival without passion.",
    symptoms: [
      "Feeling detached from major professional milestones",
      "Cynicism towards long-term career advancement opportunities",
      "Operating on automatic pilot while internal disparity gap widens",
      "Reluctance to take calculated risks that previously excited you",
    ],
    cognitiveImpact: "Affective blunting and cognitive dissonance between actual state and intrinsic potential.",
    neuroTrigger: "Learned helplessness loops reinforced by unaligned organizational environments.",
    intervention: {
      title: "Core Driver Re-alignment & NLP Pattern Interrupt",
      description: "Break conditioned emotional loops through targeted cognitive reframing and vision anchoring.",
      keyActions: [
        "Execute an NLP Values & Hierarchy Re-alignment Session",
        "Formulate a 3-Tier Strategic Risk Portfolio",
        "Re-engage intrinsic motivation triggers via state control exercises",
      ],
    },
    color: "from-rose-500/20 to-rose-600/10 border-rose-500/30 text-rose-400",
  },
  {
    id: 4,
    title: "Stage 4: Chronic Exhaustion & Identity Drift",
    subtitle: "Complete momentum shutdown and loss of directional conviction.",
    symptoms: [
      "Total mental and physical exhaustion unaddressed by basic rest",
      "Severe disconnection between personal identity and daily role",
      "Impulsive desire to abandon established career or business entirely",
      "Complete collapse in strategic execution velocity",
    ],
    cognitiveImpact: "Systemic neuro-chemical burnout and profound cognitive fatigue.",
    neuroTrigger: "Complete breakdown of executive control networks requiring structural intervention.",
    intervention: {
      title: "The Systemic Identity Restructure",
      description: "Complete reset of operational boundaries followed by a ground-up reconstruction of the career blueprint.",
      keyActions: [
        "Initiate a 7-day complete cognitive circuit reset",
        "Build a Lean Career Blueprint with Sadiq (1:1 Intensive)",
        "Re-architect professional ecosystem and high-leverage leverage points",
      ],
    },
    color: "from-red-600/25 to-red-900/20 border-red-500/40 text-red-400",
  },
];

export const LEAN_PILLARS: PillarData[] = [
  {
    id: "clarity",
    title: "1. Clarity",
    tagline: "Strip Away Mental Noise & Identify Needle-Movers",
    description:
      "Most leaders are overwhelmed not by a lack of options, but by a lack of clarity. Sadiq's Clarity framework strips away non-essential noise, exposes root bottlenecks, and isolates the single highest-leverage lever for growth.",
    iconName: "Compass",
    principles: [
      "The 80/20 Cognitive Signal Filter",
      "Uncovering the Root Personal Disparity Bottleneck",
      "Eliminating False Priority Traps",
      "Establishing Unshakable Internal Truths",
    ],
    nlpTechnique: "Meta-Model Questioning to dismantle limiting beliefs and mental distortion.",
    outcome: "Laser-sharp focus on the 1-2 strategic actions that yield 80% of career breakthroughs.",
  },
  {
    id: "direction",
    title: "2. Direction",
    tagline: "Align Trajectory with Intrinsic Neuro-Cognitive Drivers",
    description:
      "Clarity without direction breeds restless energy. Sadiq helps executives map out a 36-month non-linear career trajectory that aligns with their deepest psychological strengths and market opportunities.",
    iconName: "Target",
    principles: [
      "Mapping the Non-Linear Career Trajectory",
      "Neuro-Cognitive Alignment (Passion + Skill + Market Leverage)",
      "Strategic Positioning in High-Value Ecosystems",
      "Future Self Memory Construction",
    ],
    nlpTechnique: "Timeline Coaching & Spatial Anchor Mapping for multi-year goal internalization.",
    outcome: "Absolute certainty in where you are heading and why every current move matters.",
  },
  {
    id: "strategy",
    title: "3. Strategy",
    tagline: "Design Frictionless Decision Architecture & Systems",
    description:
      "A grand direction fails without elegant strategy. Sadiq integrates NLP decision templates, high-leverage delegation protocols, and lean personal systems to ensure decision-making becomes seamless.",
    iconName: "Cpu",
    principles: [
      "The 2-Choice Forced Executive Decision Matrix",
      "Designing High-Yield Personal Operating Systems",
      "Negotiation & Executive Presence Anchors",
      "Systemic Risk Mitigation Framework",
    ],
    nlpTechnique: "Sub-modality Reframing & Anchor Installation for high-stress execution.",
    outcome: "Ability to make high-stakes, multi-million dollar decisions with calm precision.",
  },
  {
    id: "action",
    title: "4. Action",
    tagline: "Execute with Relentless Velocity & Low Friction",
    description:
      "Strategy comes to life only through action. The Lean Thinking Method enforces friction-free execution loops, rapid feedback integration, and sustainable energy management.",
    iconName: "Zap",
    principles: [
      "Frictionless Execution Sprints",
      "Daily Neuro-State Control & Micro-Rituals",
      "Eliminating Procrastination at the Subconscious Level",
      "Continuous Lean Feedback Loops",
    ],
    nlpTechnique: "Swish Patterning & Somatic State Priming for instant focus activation.",
    outcome: "Consistent 3x-5x execution velocity without creeping stress or burnout.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-1",
    clientRole: "VP of Product Engineering",
    industry: "Enterprise SaaS ($120M ARR)",
    initialChallenge: "Trapped in Stage 2 Burnout Loop, working 70hr weeks, unable to step into C-suite conversation.",
    disparityGapBefore: 68,
    disparityGapAfter: 12,
    burnoutStageBefore: 2,
    keyStrategyApplied: "Lean Thinking Clarity Audit & NLP Executive Presence Anchoring",
    metricResult: "Promoted to Chief Product Officer in 7 months; reduced weekly workload by 22 hours.",
    quote: "Sadiq helped me realize I wasn't lacking talent—I was trapped in a decision-paralysis loop. His method fundamentally shifted how I operate.",
    author: "Marcus Vance",
  },
  {
    id: "cs-2",
    clientRole: "Tech Founder & CEO",
    industry: "AI & Fintech",
    initialChallenge: "Severe Stage 3 Stagnation, revenue flatlined at $4M, identity drift and exhaustion.",
    disparityGapBefore: 82,
    disparityGapAfter: 15,
    burnoutStageBefore: 3,
    keyStrategyApplied: "The Burnout Loop Intervention & Strategic Career / Founder Alignment",
    metricResult: "Scales company from $4M to $18M ARR while reclaiming 3 days/week of strategic deep work.",
    quote: "Sadiq's Lean Thinking Method isn't just coaching—it's precision cognitive engineering. It saved my company and my sanity.",
    author: "Elena Rostova",
  },
  {
    id: "cs-3",
    clientRole: "Managing Director",
    industry: "Global Investment Banking",
    initialChallenge: "Stuck in Stage 1 Over-exertion, career growth plateaued despite record deal volumes.",
    disparityGapBefore: 54,
    disparityGapAfter: 8,
    burnoutStageBefore: 1,
    keyStrategyApplied: "Decision Matrix Overhaul & Strategic Positioning Framework",
    metricResult: "Secured Partner equity track & closed $140M cross-border merger with zero added stress.",
    quote: "Sadiq pinpointed my exact disparity gap in our very first 30 minutes. The ROI on working with Sadiq has been priceless.",
    author: "David K. Chen",
  },
];

export const COACHING_PROGRAMS: CoachingProgram[] = [
  {
    id: "intensive",
    title: "1:1 Strategic Mastery Intensive",
    subtitle: "Sadiq's premier 6-month bespoke executive transformation partnership.",
    duration: "6 Months (Bi-Weekly 1:1)",
    bestFor: "C-Suite Executives, Founders, and Senior VPs earning $250k–$2M+ seeking exponential breakthroughs.",
    features: [
      "Direct 1:1 Coaching with Sadiq (Bi-weekly 75-min deep sessions)",
      "Full Personal Disparity Gap & Neuro-Profile Audit",
      "Custom Lean Thinking Personal Operating System build",
      "Burnout Loop Elimination & Real-time Emergency Advisory access",
      "NLP Executive Presence & High-Stakes Negotiation Priming",
      "Private WhatsApp / Telegram Direct Signal Line with Sadiq",
    ],
    badge: "Most Exclusive",
    highlighted: true,
  },
  {
    id: "breakthrough",
    title: "Executive Career Breakthrough Sprint",
    subtitle: "Rapid 90-day trajectory recalibration and strategic positioning.",
    duration: "90 Days (8 Intensive Sessions)",
    bestFor: "High-potential Directors, VPs, and Leaders facing career plateaus or transition decisions.",
    features: [
      "8 Focused 1:1 Coaching Sprints with Sadiq",
      "The 4-Stage Burnout Diagnostic & Intervention Protocol",
      "3-Year Strategic Trajectory & Career positioning map",
      "Cognitive Reframing & Decision Protocol Toolkit",
      "Personal Branding & C-Suite Messaging Architecture",
    ],
    highlighted: false,
  },
  {
    id: "advisory",
    title: "Founder & Leadership Board Advisory",
    subtitle: "Strategic mindset and execution counsel for executive leadership teams.",
    duration: "12 Months Retainer",
    bestFor: "Growth-stage Founding Teams and Executive Boards ($5M–$50M ARR).",
    features: [
      "Monthly Executive Leadership Mindset Alignment Sprints",
      "Quarterly On-Site Lean Thinking Strategy Workshops",
      "Team Burnout-Stagnation Risk Audits & Mitigation",
      "Executive Decision Architecture Reviews",
    ],
    highlighted: false,
  },
];

export const FAQS = [
  {
    q: "What is the Personal Disparity Gap?",
    a: "The Personal Disparity Gap is the difference between where an executive is currently performing and where their actual ceiling potential lies. Most high-performers operate at only 40-60% of their true potential due to invisible cognitive friction, decision fatigue, and systemic misalignment.",
  },
  {
    q: "How is Coach Sadiq's approach different from traditional executive coaching?",
    a: "Traditional coaching relies on generic accountability and pep talks. Sadiq integrates Lean Systems Engineering, Cognitive Psychology, and Neuro-Linguistic Programming (NLP) to re-engineer how you think, make decisions, and execute at the sub-conscious level.",
  },
  {
    q: "How does the Burnout-Stagnation Loop intervention work?",
    a: "The Burnout-Stagnation Loop has 4 distinct stages. Sadiq identifies your exact stage and applies a surgical intervention—purging low-value energy sinks, reframing stress triggers with NLP, and re-architecting your career trajectory so growth feeds energy rather than draining it.",
  },
  {
    q: "Who is Sadiq's ideal client?",
    a: "Sadiq works exclusively with ambitious executives, senior leaders, founders, and high-impact professionals who are driven, open to cognitive reframing, and ready to bridge their Personal Disparity Gap.",
  },
];
