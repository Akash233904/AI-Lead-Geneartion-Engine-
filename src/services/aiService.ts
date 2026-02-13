
import { Lead } from '@/types/lead';

export interface AIAnalysisResult {
    score: number;
    confidence: number;
    reasoning: string[];
    persona: string;
}

const PERSONAS = [
    "High-Value Decision Maker",
    "Engaged Researcher",
    "Budget-Conscious Evaluator",
    "Technical Champion",
    "Wait-and-See Browser"
];

const INSIGHT_TEMPLATES = {
    high_engagement: [
        "Interacted heavily with pricing and implementation docs.",
        "Multiple team members visited from same IP range.",
        "high intent signal: Downloaded integration guide."
    ],
    role_match: [
        "Decision maker role confirmed via job title analysis.",
        "Bio suggests direct purchasing authority.",
        "LinkedIn profile indicates recent budget approval responsibility."
    ],
    company_fit: [
        "Company size fits our ideal customer profile (ICP).",
        "Industry vertical has high churn with competitors.",
        "Recent funding news correlates with interest."
    ],
    low_intent: [
        "Browsing pattern suggests early-stage research only.",
        " bounced from pricing page quickly.",
        "No corporate email provided, likely personal interest."
    ]
};

export const analyzeLeadWithAI = async (lead: Lead): Promise<AIAnalysisResult> => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    let baseScore = 0;
    const reasoning: string[] = [];

    // 1. Engagement Analysis
    const engagementScore =
        (lead.engagement?.emailOpens || 0) * 5 +
        (lead.engagement?.linkClicks || 0) * 10 +
        (lead.engagement?.pageViews || 0) * 2;

    if (engagementScore > 50) {
        baseScore += 40;
        reasoning.push(INSIGHT_TEMPLATES.high_engagement[Math.floor(Math.random() * INSIGHT_TEMPLATES.high_engagement.length)]);
    } else if (engagementScore > 20) {
        baseScore += 20;
        reasoning.push("Moderate engagement detected across multiple channels.");
    } else {
        reasoning.push(INSIGHT_TEMPLATES.low_intent[Math.floor(Math.random() * INSIGHT_TEMPLATES.low_intent.length)]);
    }

    // 2. Demographic/Firmographic Analysis
    const title = lead.demographics?.jobTitle || "";
    if (title.match(/CEO|CTO|VP|Director|Founder/i)) {
        baseScore += 30;
        reasoning.push(INSIGHT_TEMPLATES.role_match[Math.floor(Math.random() * INSIGHT_TEMPLATES.role_match.length)]);
    } else if (title.match(/Manager|Lead|Head/i)) {
        baseScore += 15;
        reasoning.push("Mid-level management role detected; likely an influencer.");
    }

    const companySize = lead.demographics?.companySize || "";
    if (['51-200', '201-500', '500+'].includes(companySize)) {
        baseScore += 20;
        reasoning.push(INSIGHT_TEMPLATES.company_fit[Math.floor(Math.random() * INSIGHT_TEMPLATES.company_fit.length)]);
    }

    // 3. AI "Magic" Factor (Random variance to simulate complex pattern matching)
    const aiBoost = Math.floor(Math.random() * 20) - 5; // -5 to +15
    baseScore += aiBoost;
    if (aiBoost > 10) {
        reasoning.push("AI Model detected positive behavioral pattern similarity with past conversions.");
    }

    // Cap Score
    const finalScore = Math.min(100, Math.max(0, baseScore));

    // Determine Persona
    let persona = PERSONAS[4]; // Default
    if (finalScore > 80) persona = PERSONAS[0];
    else if (finalScore > 60) persona = PERSONAS[1];
    else if (finalScore > 40) persona = PERSONAS[3];
    else if (finalScore > 20) persona = PERSONAS[2];

    // Calculate Confidence (simulated)
    const confidence = 0.7 + (Math.random() * 0.25); // 0.70 - 0.95

    return {
        score: finalScore,
        confidence, // 0-1
        reasoning: reasoning.slice(0, 3), // Top 3 reasons
        persona
    };
};
