import type { Block } from '../types/index'
import { generateId } from './utils'

export interface Template {
  id: string
  title: string
  description: string
  emoji: string
  moduleTitle: string
  moduleDescription: string
  blocks: () => Block[]
}

export const TEMPLATES: Template[] = [
  {
    id: 'mutual-funds',
    title: 'Mutual Funds Basics',
    description: 'SIP calculator + quiz + key terms',
    emoji: '📈',
    moduleTitle: 'Mutual Funds — A Beginner\'s Guide',
    moduleDescription: 'Everything you need to know to start investing in mutual funds',
    blocks: () => [
      { id: generateId(), type: 'heading', data: { content: 'What is a Mutual Fund?', level: 1 } },
      { id: generateId(), type: 'text', data: { content: '<p>A mutual fund pools money from many investors to purchase a diversified portfolio of stocks, bonds, or other securities. It is managed by professional fund managers.</p>' } },
      { id: generateId(), type: 'keyterm', data: { term: 'NAV (Net Asset Value)', definition: 'The per-unit price of a mutual fund. Calculated by dividing total assets minus liabilities by the number of units.' } },
      { id: generateId(), type: 'keyterm', data: { term: 'SIP (Systematic Investment Plan)', definition: 'A method of investing a fixed amount in a mutual fund at regular intervals — weekly, monthly, or quarterly.' } },
      { id: generateId(), type: 'callout', data: { content: 'Mutual funds are subject to market risk. Past performance is not indicative of future returns.', variant: 'warning' } },
      { id: generateId(), type: 'heading', data: { content: 'Types of Mutual Funds', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<ul><li><strong>Equity Funds</strong> — Invest in stocks. High risk, high return.</li><li><strong>Debt Funds</strong> — Invest in bonds. Low risk, stable returns.</li><li><strong>Hybrid Funds</strong> — Mix of equity and debt.</li><li><strong>Index Funds</strong> — Track a market index like Nifty 50.</li></ul>' } },
      { id: generateId(), type: 'tip', data: { content: 'Start with index funds if you\'re a beginner. They have lower expense ratios and historically beat most actively managed funds.' } },
      { id: generateId(), type: 'heading', data: { content: 'SIP Calculator', level: 2 } },
      { id: generateId(), type: 'calculator', data: { type: 'sip' } },
      { id: generateId(), type: 'heading', data: { content: 'Test Your Knowledge', level: 2 } },
      { id: generateId(), type: 'quiz', data: { question: 'What does NAV stand for in mutual funds?', options: [{ id: 'a', text: 'Net Annual Value' }, { id: 'b', text: 'Net Asset Value' }, { id: 'c', text: 'New Asset Valuation' }, { id: 'd', text: 'None of the above' }], correctId: 'b', explanation: 'NAV stands for Net Asset Value — the per-unit market value of a mutual fund scheme.' } },
      { id: generateId(), type: 'badge', data: { title: 'Mutual Funds Explorer', description: 'Completed the Mutual Funds Basics module', icon: '📈' } },
      { id: generateId(), type: 'progress', data: { label: 'Module Progress', value: 10, max: 10, color: '#6366f1' } },
    ],
  },
  {
    id: 'retirement',
    title: 'Retirement Planning',
    description: 'Compound interest + EPF + quiz',
    emoji: '🏖️',
    moduleTitle: 'Retirement Planning — Start Early, Retire Rich',
    moduleDescription: 'A step-by-step guide to building your retirement corpus',
    blocks: () => [
      { id: generateId(), type: 'heading', data: { content: 'Why Plan for Retirement?', level: 1 } },
      { id: generateId(), type: 'text', data: { content: '<p>Retirement planning ensures you have enough money to maintain your lifestyle after you stop working. The earlier you start, the more you benefit from compounding.</p>' } },
      { id: generateId(), type: 'callout', data: { content: '🕐 The best time to start saving for retirement was 20 years ago. The second best time is today.', variant: 'info' } },
      { id: generateId(), type: 'heading', data: { content: 'The Power of Compounding', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<p>Compound interest is often called the <strong>8th wonder of the world</strong>. Your money earns returns, and those returns earn returns — creating exponential growth over time.</p>' } },
      { id: generateId(), type: 'calculator', data: { type: 'compound' } },
      { id: generateId(), type: 'keyterm', data: { term: 'EPF (Employee Provident Fund)', definition: 'A government-backed retirement savings scheme where both employer and employee contribute 12% of basic salary monthly.' } },
      { id: generateId(), type: 'keyterm', data: { term: 'NPS (National Pension System)', definition: 'A voluntary retirement savings scheme regulated by PFRDA. Offers tax benefits under Section 80CCD.' } },
      { id: generateId(), type: 'heading', data: { content: 'Retirement Checklist', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<ul><li>Estimate your retirement corpus needed</li><li>Calculate how much to save monthly</li><li>Start EPF / PPF / NPS contributions</li><li>Build an emergency fund first</li><li>Review and rebalance portfolio annually</li></ul>' } },
      { id: generateId(), type: 'tip', data: { content: 'A simple rule: save at least 15% of your income for retirement. Increase by 1% every year.' } },
      { id: generateId(), type: 'quiz', data: { question: 'At what rate does EPF currently provide returns in India?', options: [{ id: 'a', text: '6.5% per annum' }, { id: 'b', text: '7.1% per annum' }, { id: 'c', text: '8.15% per annum' }, { id: 'd', text: '9% per annum' }], correctId: 'c', explanation: 'EPF currently provides 8.15% per annum interest (FY 2023-24), making it one of the safest high-yield instruments.' } },
      { id: generateId(), type: 'badge', data: { title: 'Retirement Planner', description: 'Completed the Retirement Planning module', icon: '🏖️' } },
      { id: generateId(), type: 'progress', data: { label: 'Module Progress', value: 10, max: 10, color: '#22c55e' } },
    ],
  },
  {
    id: 'emergency-fund',
    title: 'Emergency Fund Setup',
    description: 'How to build a 6-month safety net',
    emoji: '🛡️',
    moduleTitle: 'Emergency Fund — Your Financial Safety Net',
    moduleDescription: 'Learn why an emergency fund is the foundation of financial security',
    blocks: () => [
      { id: generateId(), type: 'heading', data: { content: 'What is an Emergency Fund?', level: 1 } },
      { id: generateId(), type: 'text', data: { content: '<p>An emergency fund is a dedicated pool of money set aside to cover unexpected expenses — job loss, medical emergencies, urgent repairs — without going into debt.</p>' } },
      { id: generateId(), type: 'callout', data: { content: 'An emergency fund is NOT an investment. It should be liquid and easily accessible at all times.', variant: 'warning' } },
      { id: generateId(), type: 'heading', data: { content: 'How Much Should You Save?', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<p>Financial experts recommend saving <strong>3–6 months of monthly expenses</strong>. If you are self-employed or have dependents, aim for <strong>9–12 months</strong>.</p>' } },
      { id: generateId(), type: 'keyterm', data: { term: 'Liquid Fund', definition: 'A type of mutual fund that invests in short-term money market instruments. Ideal for parking emergency funds — better returns than savings accounts with quick withdrawal.' } },
      { id: generateId(), type: 'tip', data: { content: 'Keep your emergency fund in a high-yield savings account or liquid mutual fund — not in stocks or locked-in FDs.' } },
      { id: generateId(), type: 'heading', data: { content: 'Building Your Fund: Step by Step', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<ol><li>Calculate your monthly essential expenses</li><li>Set a target: 6× monthly expenses</li><li>Automate a fixed transfer on salary day</li><li>Open a separate account to avoid spending it</li><li>Replenish immediately after any withdrawal</li></ol>' } },
      { id: generateId(), type: 'progress', data: { label: 'Fund Goal Progress', value: 2, max: 6, color: '#f59e0b' } },
      { id: generateId(), type: 'quiz', data: { question: 'Where is the BEST place to keep your emergency fund?', options: [{ id: 'a', text: 'Fixed Deposit (1 year lock-in)' }, { id: 'b', text: 'Stock market' }, { id: 'c', text: 'High-yield savings account or liquid fund' }, { id: 'd', text: 'Real estate' }], correctId: 'c', explanation: 'Emergency funds must be liquid (accessible quickly) and safe. High-yield savings accounts and liquid funds offer both.' } },
      { id: generateId(), type: 'badge', data: { title: 'Safety Net Builder', description: 'Completed the Emergency Fund module', icon: '🛡️' } },
    ],
  },
  {
    id: 'insurance',
    title: 'Insurance 101',
    description: 'Term, health & life insurance guide',
    emoji: '🔒',
    moduleTitle: 'Insurance 101 — Protect What Matters',
    moduleDescription: 'Understanding term life, health, and general insurance',
    blocks: () => [
      { id: generateId(), type: 'heading', data: { content: 'Why Insurance Matters', level: 1 } },
      { id: generateId(), type: 'text', data: { content: '<p>Insurance is a financial product that protects you and your family against large, unexpected financial losses. It transfers risk from you to the insurer in exchange for a premium.</p>' } },
      { id: generateId(), type: 'callout', data: { content: 'Buy insurance for protection, NOT as an investment. Mixing the two (e.g., ULIPs) usually gives poor returns.', variant: 'danger' } },
      { id: generateId(), type: 'heading', data: { content: 'Types of Insurance', level: 2 } },
      { id: generateId(), type: 'keyterm', data: { term: 'Term Life Insurance', definition: 'Pure life cover for a fixed period. Pays a death benefit to nominees if the policyholder dies during the term. Cheapest form of life insurance.' } },
      { id: generateId(), type: 'keyterm', data: { term: 'Health Insurance', definition: 'Covers medical expenses including hospitalization, surgery, and critical illness. Essential for every individual and family.' } },
      { id: generateId(), type: 'keyterm', data: { term: 'Premium', definition: 'The amount you pay periodically (monthly/annually) to keep your insurance policy active.' } },
      { id: generateId(), type: 'tip', data: { content: 'Buy term insurance with a cover of at least 10–15× your annual income. Buy health insurance separately — never depend only on employer coverage.' } },
      { id: generateId(), type: 'heading', data: { content: 'How Much Cover Do You Need?', level: 2 } },
      { id: generateId(), type: 'text', data: { content: '<ul><li><strong>Life Insurance:</strong> 10–15× annual income</li><li><strong>Health Insurance:</strong> Minimum ₹5–10 lakh per family</li><li><strong>Critical Illness:</strong> ₹25–50 lakh if in high-risk profession</li></ul>' } },
      { id: generateId(), type: 'quiz', data: { question: 'Which type of insurance gives the highest life cover at the lowest premium?', options: [{ id: 'a', text: 'Endowment Plan' }, { id: 'b', text: 'ULIP' }, { id: 'c', text: 'Term Insurance' }, { id: 'd', text: 'Whole Life Insurance' }], correctId: 'c', explanation: 'Term insurance is pure protection with no investment component, making it the cheapest way to get high life cover.' } },
      { id: generateId(), type: 'badge', data: { title: 'Risk Manager', description: 'Completed the Insurance 101 module', icon: '🔒' } },
      { id: generateId(), type: 'progress', data: { label: 'Module Progress', value: 10, max: 10, color: '#ef4444' } },
    ],
  },
]
