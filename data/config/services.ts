import {
  Calculator,
  FileText,
  TrendingUp,
  Users,
  Building2,
  GraduationCap,
  Receipt,
  Briefcase,
  PiggyBank,
  Shield,
  LineChart,
  Wallet
} from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  features: string[];
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: typeof Calculator;
  heroImage: string;
  items: ServiceItem[];
}

export const services: Service[] = [
  {
    slug: 'bookkeeping-payroll',
    title: 'Bookkeeping & Payroll Services',
    shortTitle: 'Bookkeeping & Payroll',
    description: 'Keep your financial records accurate and your employees paid on time with our comprehensive bookkeeping and payroll solutions.',
    icon: FileText,
    heroImage: '/images/services/bookkeeping.jpg',
    items: [
      {
        title: 'Monthly Bookkeeping',
        description: 'Comprehensive monthly bookkeeping to keep your finances organized and up-to-date.',
        features: [
          'Bank and credit card reconciliation',
          'Accounts receivable and payable management',
          'Monthly financial statement preparation',
          'QuickBooks Online or Desktop management',
          'Custom chart of accounts setup',
        ],
      },
      {
        title: 'Weekly Bookkeeping',
        description: 'More frequent bookkeeping for businesses with high transaction volumes.',
        features: [
          'Weekly transaction categorization',
          'Real-time cash flow monitoring',
          'Invoice and bill processing',
          'Vendor payment management',
          'Weekly financial reports',
        ],
      },
      {
        title: 'Payroll Services',
        description: 'Full-service payroll processing to ensure your employees are paid accurately and on time.',
        features: [
          'Payroll setup and processing through Gusto, QuickBooks, or ADP',
          'Direct deposit setup and management',
          'W-2 and 1099 preparation',
          'Payroll tax filing and compliance',
          'Employee onboarding support',
          'Time tracking integration',
        ],
      },
      {
        title: 'Reconciliation Services',
        description: 'For businesses that handle their own bookkeeping but need help with reconciliation.',
        features: [
          'Monthly bank reconciliation',
          'Credit card statement reconciliation',
          'Year-end cleanup and adjustments',
          'Audit preparation assistance',
        ],
      },
    ],
  },
  {
    slug: 'business',
    title: 'Business Services',
    shortTitle: 'Business',
    description: 'Comprehensive business accounting and advisory services to help your company thrive.',
    icon: Briefcase,
    heroImage: '/images/services/business-hero.jpg',
    items: [
      {
        title: 'Business Tax Preparation',
        description: 'Expert business tax return preparation for all entity types.',
        features: [
          'S-Corporation, Partnership, and C-Corporation returns',
          'Schedule C/E preparation for sole proprietors',
          'Multi-state tax filings',
          'Estimated tax payment planning',
          'K-1 preparation for partners and shareholders',
        ],
      },
      {
        title: 'Financial Statement Analysis',
        description: 'Strategic financial guidance to optimize your business performance.',
        features: [
          'Profit & Loss statement analysis',
          'Balance sheet review and optimization',
          'Cash flow analysis and forecasting',
          'Budget vs. actual variance reporting',
          'Key performance indicator tracking',
        ],
      },
      {
        title: 'Tax Planning & Strategy',
        description: 'Proactive tax planning to minimize your business tax liability.',
        features: [
          'Quarterly tax planning sessions',
          'Entity structure optimization',
          'Retirement plan recommendations',
          'Equipment and asset purchase timing',
          'Year-end tax saving strategies',
        ],
      },
      {
        title: 'Business Advisory',
        description: 'Expert guidance on business decisions and growth strategies.',
        features: [
          'Business valuation assistance',
          'Succession planning support',
          'Buy/sell agreement guidance',
          'Merger and acquisition consulting',
          'Growth strategy development',
        ],
      },
    ],
  },
  {
    slug: 'virtual-cfo',
    title: 'Virtual CFO Services',
    shortTitle: 'Virtual CFO',
    description: 'All the benefits of an in-house CFO at a fraction of the cost. Strategic financial leadership for growing businesses.',
    icon: Users,
    heroImage: '/images/services/virtual-cfo.jpg',
    items: [
      {
        title: 'Financial Strategy & Planning',
        description: 'High-level financial strategy and planning tailored to your business goals.',
        features: [
          'Annual budgeting and forecasting',
          'Long-term financial planning',
          'Capital allocation strategy',
          'Investment analysis',
          'Pricing strategy optimization',
        ],
      },
      {
        title: 'Cash Flow Management',
        description: 'Optimize your cash flow to ensure business stability and growth.',
        features: [
          'Weekly cash flow forecasting',
          'Working capital optimization',
          'Accounts receivable acceleration',
          'Vendor payment strategy',
          'Line of credit management',
        ],
      },
      {
        title: 'Financial Reporting & KPIs',
        description: 'Custom financial dashboards and reports to track business performance.',
        features: [
          'Custom financial dashboard creation',
          'Monthly executive financial reports',
          'Key performance indicator development',
          'Benchmark analysis vs. industry standards',
          'Board and investor reporting',
        ],
      },
      {
        title: 'Fractional CFO Advisory',
        description: 'On-demand access to CFO-level expertise for critical business decisions.',
        features: [
          'Monthly strategy meetings',
          'Bank and lender relationship management',
          'Contract and deal analysis',
          'Due diligence support',
          'Financial policy development',
        ],
      },
    ],
  },
  {
    slug: 'business-formation',
    title: 'Business Formation & Entity Setup',
    shortTitle: 'Business Formation',
    description: 'Expert guidance on choosing and forming the right business structure for your goals.',
    icon: Building2,
    heroImage: '/images/services/business-formation.jpg',
    items: [
      {
        title: 'Entity Selection Consultation',
        description: 'Understand the pros and cons of each business structure for your situation.',
        features: [
          'Sole Proprietorship vs. LLC analysis',
          'S-Corp vs. C-Corp comparison',
          'Partnership structure options',
          'Tax implications of each entity type',
          'Liability protection considerations',
          'State-specific requirements',
        ],
      },
      {
        title: 'LLC Formation',
        description: 'Complete LLC setup services from start to finish.',
        features: [
          'Business name selection and availability check',
          'Articles of Organization filing',
          'Operating Agreement preparation',
          'EIN (Tax ID) application',
          'State registration and compliance',
          'Banking setup guidance',
        ],
      },
      {
        title: 'Corporation Formation',
        description: 'Full-service corporation setup for C-Corps and S-Corps.',
        features: [
          'Articles of Incorporation filing',
          'Corporate bylaws preparation',
          'Initial board resolutions',
          'Stock certificate issuance',
          'S-Corp election filing (Form 2553)',
          'Corporate compliance calendar setup',
        ],
      },
      {
        title: 'Post-Formation Support',
        description: 'Ongoing compliance and maintenance support for your new business.',
        features: [
          'Annual report filing reminders',
          'Registered agent services',
          'Corporate minute book maintenance',
          'Entity conversion assistance',
          'Multi-state registration support',
        ],
      },
    ],
  },
  {
    slug: 'scorp-bootcamp',
    title: 'S-Corp Bootcamp',
    shortTitle: 'S-Corp Bootcamp',
    description: 'Learn everything about owning and forming an S-Corporation in our comprehensive bootcamp session.',
    icon: GraduationCap,
    heroImage: '/images/services/scorp.jpg',
    items: [
      {
        title: '60-90 Minute Deep Dive',
        description: 'A comprehensive session covering everything you need to know about S-Corps.',
        features: [
          'What is an S-Corporation and how does it work?',
          'S-Corp vs. LLC tax comparison',
          'Reasonable salary requirements explained',
          'Self-employment tax savings calculation',
          'Qualification requirements and limitations',
          'Real-world case studies and examples',
        ],
      },
      {
        title: 'S-Corp Benefits Analysis',
        description: 'Personalized analysis to determine if S-Corp status makes sense for you.',
        features: [
          'Tax savings projection based on your income',
          'Break-even analysis for S-Corp conversion',
          'Payroll cost considerations',
          'Administrative burden assessment',
          'Timeline for realizing tax benefits',
        ],
      },
      {
        title: 'S-Corp Operations Overview',
        description: 'Learn what it takes to run an S-Corporation properly.',
        features: [
          'Payroll setup and processing requirements',
          'Quarterly estimated tax payments',
          'Corporate formalities and record-keeping',
          'Year-end closing procedures',
          'Common S-Corp mistakes to avoid',
        ],
      },
      {
        title: 'Implementation Roadmap',
        description: 'A clear path forward if S-Corp is right for you.',
        features: [
          'Step-by-step conversion timeline',
          'Required documentation checklist',
          'Payroll provider recommendations',
          'First-year compliance calendar',
          'Ongoing support options',
        ],
      },
    ],
  },
  {
    slug: 'tax',
    title: 'Tax Preparation Services',
    shortTitle: 'Tax',
    description: 'Professional tax preparation services for individuals, businesses, and trusts.',
    icon: Calculator,
    heroImage: '/images/services/tax-hero.jpg',
    items: [
      {
        title: 'Individual Tax',
        description: 'Comprehensive personal tax return preparation.',
        features: [
          'Federal, State, School District, and City filings',
          'Option for fully Online services with video and phone calls or our in person option with paper tax returns and in person meetings',
          'Prices vary based on complexity of return',
          'Ask us about Silver/Gold Preparation if you are looking for more than just tax prep',
        ],
      },
      {
        title: 'Business Tax',
        description: 'Expert preparation for all business entity types.',
        features: [
          'S-Corporation Returns',
          'Partnership Returns',
          'C-Corporation Returns',
          'Schedule C/E Returns',
          'This includes the Federal, State, and City return filings if applicable',
          'K-1 preparation if applicable',
        ],
      },
      {
        title: 'Trust/Estate Tax',
        description: 'Specialized tax preparation for trusts and estates.',
        features: [
          'Trust/Estate tax preparation',
          'K-1 Prep if applicable',
        ],
      },
      {
        title: 'Tax Planning',
        description: 'Strategic tax planning to minimize your tax liability.',
        features: [
          'Note, all tax packages come with a tax planning package',
          'Tax Planning for retirement, selling property, moving, having kids, increasing income, etc.',
        ],
      },
    ],
  },
  {
    slug: 'financial-planning',
    title: 'Financial Planning',
    shortTitle: 'Financial Planning',
    description: 'Comprehensive financial planning to help you achieve your life goals and secure your financial future.',
    icon: TrendingUp,
    heroImage: '/images/services/financial-planning-hero.jpg',
    items: [
      {
        title: 'Retirement Planning',
        description: 'Plan for the retirement you deserve, whether early, semi-retirement, or traditional full retirement.',
        features: [
          'Retirement income projection and analysis',
          'Social Security optimization strategies',
          'Pension analysis and maximization',
          '401(k) and IRA distribution planning',
          'Early retirement feasibility studies',
          'Required Minimum Distribution (RMD) planning',
        ],
      },
      {
        title: 'Investment Strategy',
        description: 'Develop a personalized investment approach aligned with your goals, timeline, and risk tolerance.',
        features: [
          'Asset allocation strategy development',
          'Portfolio diversification analysis',
          'Risk tolerance assessment',
          'Investment account consolidation review',
          'Tax-efficient investing strategies',
          'Rebalancing recommendations',
        ],
      },
      {
        title: 'Tax Planning Integration',
        description: 'Coordinate your financial plan with tax-efficient strategies to keep more of what you earn.',
        features: [
          'Roth conversion analysis and timing',
          'Tax-loss harvesting opportunities',
          'Capital gains planning',
          'Income timing strategies',
          'Estate and gift tax planning',
          'Charitable giving optimization',
        ],
      },
      {
        title: 'Life Transition Planning',
        description: 'Navigate major life changes with confidence through personalized financial guidance.',
        features: [
          'Divorce financial planning and CDFA support',
          'Inheritance and windfall management',
          'Career change financial impact analysis',
          'Relocation financial planning',
          'Business sale preparation',
          'Widow/widower financial guidance',
        ],
      },
      {
        title: 'Insurance & Risk Management',
        description: 'Protect your family and assets with a comprehensive insurance review.',
        features: [
          'Life insurance needs analysis',
          'Disability insurance review',
          'Long-term care planning',
          'Property and casualty insurance review',
          'Umbrella liability assessment',
          'Insurance cost optimization',
        ],
      },
      {
        title: 'Debt & Cash Flow Strategy',
        description: 'Optimize your cash flow and develop a strategic approach to debt management.',
        features: [
          'Debt payoff strategy development',
          'Mortgage refinance analysis',
          'Emergency fund planning',
          'Cash flow budgeting',
          'Banking and credit management',
          'College funding strategies (529 plans)',
        ],
      },
    ],
  },
];

// Service cards for homepage
export const serviceCards = [
  {
    title: 'Bookkeeping & Payroll',
    description: 'We keep your financial records accurate and provide detailed reports to support informed decisions.',
    icon: FileText,
    href: '/services/bookkeeping-payroll',
  },
  {
    title: 'Tax Preparation',
    description: 'Tailored tax strategies to maximize savings and ensure complete compliance during tax season.',
    icon: Calculator,
    href: '/services/tax',
  },
  {
    title: 'Financial Planning',
    description: 'Comprehensive financial plans tailored to your unique goals and circumstances.',
    icon: TrendingUp,
    href: '/services/financial-planning',
  },
  {
    title: 'Virtual CFO',
    description: 'All the benefits of an in-house accountant at a fraction of the cost.',
    icon: Users,
    href: '/services/virtual-cfo',
  },
  {
    title: 'Business Formation',
    description: 'Expert guidance on business entity formation, LLC setup, and S-Corp elections.',
    icon: Building2,
    href: '/services/business-formation',
  },
  {
    title: 'S-Corp Bootcamp',
    description: 'Learn everything about owning and forming an S-Corporation in a 60-90 minute consultation.',
    icon: GraduationCap,
    href: '/services/scorp-bootcamp',
  },
];
