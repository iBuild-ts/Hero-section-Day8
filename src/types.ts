export interface FinancialState {
  initialInvestment: number;
  monthlySavings: number;
  expectedAnnualReturn: number;
  years: number;
}

export interface InvestmentMilestone {
  year: number;
  totalInvested: number;
  compoundedValue: number;
  interestEarned: number;
}

export interface FeatureCard {
  title: string;
  description: string;
  badge: string;
  detailText: string;
  iconName: string;
}

export interface Testimonial {
  name: string;
  role: string;
  amountSaved: string;
  text: string;
  status: string;
}
