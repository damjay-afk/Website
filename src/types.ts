export interface BurnoutStage {
  id: number;
  title: string;
  subtitle: string;
  symptoms: string[];
  cognitiveImpact: string;
  neuroTrigger: string;
  intervention: {
    title: string;
    description: string;
    keyActions: string[];
  };
  color: string;
}

export interface PillarData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  principles: string[];
  nlpTechnique: string;
  outcome: string;
}

export interface CaseStudy {
  id: string;
  clientRole: string;
  industry: string;
  initialChallenge: string;
  disparityGapBefore: number;
  disparityGapAfter: number;
  burnoutStageBefore: number;
  keyStrategyApplied: string;
  metricResult: string;
  quote: string;
  author: string;
}

export interface CoachingProgram {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  bestFor: string;
  features: string[];
  badge?: string;
  highlighted?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface AssessmentState {
  clarity: number;
  direction: number;
  strategy: number;
  action: number;
  currentBurnoutStage: number;
  role: string;
  biggestObstacle: string;
  targetGoal: string;
}

export interface DiagnosticResult {
  disparityAnalysis?: string;
  burnoutIntervention?: string;
  leanThinkingRoadmap?: string[];
  recommendedCoachingTrack?: string;
}
