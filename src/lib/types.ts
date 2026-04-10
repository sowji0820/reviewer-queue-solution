
export type RiskLevel = 'low' | 'medium' | 'high';
export type CustomerTier = 'standard' | 'priority';
export type Status = 'unassigned' | 'in_review' | 'approved' | 'rejected' | 'escalated';

export interface ReviewItem {
  id: string;
  title: string;
  submitted_at: string;
  risk_level: RiskLevel;
  customer_tier: CustomerTier;
  status: Status;
  assigned_reviewer: string | null;
  notes_count: number;
  summary: string;
}

// Urgency Logic
const riskPriority = { high: 3, medium: 2, low: 1 };
const tierPriority = { priority: 2, standard: 1 };

export const sortItems = (items: ReviewItem[]) => {
  return [...items].sort((a, b) => {
    // 1. Risk Level
    if (riskPriority[b.risk_level] !== riskPriority[a.risk_level]) {
      return riskPriority[b.risk_level] - riskPriority[a.risk_level];
    }
    // 2. Customer Tier
    if (tierPriority[b.customer_tier] !== tierPriority[a.customer_tier]) {
      return tierPriority[b.customer_tier] - tierPriority[a.customer_tier];
    }
    // 3. Age (Oldest first)
    return new Date(a.submitted_at).getTime() - new Date(b.submitted_at).getTime();
  });
};