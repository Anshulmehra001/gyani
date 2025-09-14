import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Building2, 
  Shield, 
  Target,
  BookOpen,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Zap,
  Play,
  Clock,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
  DollarSign,
  PieChart,
  Calculator
} from "lucide-react";

interface StockEducationModule {
  id: string;
  title: string;
  icon: React.ReactNode;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  estimatedTime: number; // in minutes
  topics: string[];
  completed: boolean;
  rating: number;
  studentsEnrolled: number;
  description: string;
  learningOutcomes: string[];
  prerequisites?: string[];
}

interface LessonContent {
  title: string;
  content: string;
  keyPoints: string[];
  examples?: string[];
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
}

// Comprehensive educational modules with detailed content
const educationModules: StockEducationModule[] = [
  {
    id: 'basics',
    title: 'Stock Market Fundamentals',
    icon: <Building2 className="w-6 h-6" />,
    difficulty: 'Beginner',
    duration: '2 hours',
    estimatedTime: 120,
    topics: ['What are Stocks?', 'Stock Exchanges', 'NSE vs BSE', 'Market Hours', 'Types of Orders', 'Market Participants'],
    completed: false,
    rating: 4.8,
    studentsEnrolled: 15420,
    description: 'Master the fundamentals of stock markets with comprehensive coverage of Indian stock exchanges, trading basics, and market mechanics.',
    learningOutcomes: [
      'Understand what stocks represent and how they work',
      'Learn about Indian stock exchanges (NSE & BSE)',
      'Master different types of trading orders',
      'Understand market participants and their roles'
    ]
  },
  {
    id: 'indices',
    title: 'Market Indices & Benchmarks',
    icon: <BarChart3 className="w-6 h-6" />,
    difficulty: 'Beginner',
    duration: '1.5 hours',
    estimatedTime: 90,
    topics: ['NIFTY 50 Deep Dive', 'SENSEX Analysis', 'Sectoral Indices', 'Market Capitalization', 'Index Construction', 'Weightage Methods'],
    completed: false,
    rating: 4.7,
    studentsEnrolled: 12350,
    description: 'Comprehensive guide to understanding market indices, their construction, and how to use them for investment decisions.',
    learningOutcomes: [
      'Understand how NIFTY 50 and SENSEX are calculated',
      'Learn about different sectoral indices',
      'Master market cap classifications',
      'Use indices for portfolio benchmarking'
    ]
  },
  {
    id: 'fundamental-analysis',
    title: 'Fundamental Analysis Mastery',
    icon: <Calculator className="w-6 h-6" />,
    difficulty: 'Intermediate',
    duration: '3 hours',
    estimatedTime: 180,
    topics: ['Financial Statements', 'Ratio Analysis', 'P/E, P/B, ROE', 'Cash Flow Analysis', 'Industry Comparison', 'Valuation Models'],
    completed: false,
    rating: 4.9,
    studentsEnrolled: 8750,
    description: 'Deep dive into fundamental analysis with practical examples from Indian companies and real-world case studies.',
    learningOutcomes: [
      'Read and analyze financial statements',
      'Calculate and interpret key financial ratios',
      'Perform company valuation using multiple methods',
      'Compare companies within industries'
    ],
    prerequisites: ['Stock Market Fundamentals']
  },
  {
    id: 'technical-analysis',
    title: 'Technical Analysis & Chart Patterns',
    icon: <TrendingUp className="w-6 h-6" />,
    difficulty: 'Intermediate',
    duration: '2.5 hours',
    estimatedTime: 150,
    topics: ['Chart Types', 'Candlestick Patterns', 'Technical Indicators', 'Support & Resistance', 'Trend Analysis', 'Trading Strategies'],
    completed: false,
    rating: 4.6,
    studentsEnrolled: 9200,
    description: 'Master technical analysis with hands-on chart reading, pattern recognition, and indicator-based trading strategies.',
    learningOutcomes: [
      'Read different types of charts effectively',
      'Identify key candlestick patterns',
      'Use technical indicators for decision making',
      'Develop systematic trading strategies'
    ]
  },
  {
    id: 'risk-management',
    title: 'Risk Management & Portfolio Theory',
    icon: <Shield className="w-6 h-6" />,
    difficulty: 'Intermediate',
    duration: '2 hours',
    estimatedTime: 120,
    topics: ['Risk Types', 'Diversification', 'Position Sizing', 'Stop Loss Strategies', 'Portfolio Allocation', 'Risk-Return Analysis'],
    completed: false,
    rating: 4.8,
    studentsEnrolled: 7800,
    description: 'Learn professional risk management techniques used by successful investors and fund managers.',
    learningOutcomes: [
      'Identify and measure different types of risks',
      'Build diversified portfolios',
      'Implement effective stop-loss strategies',
      'Optimize risk-return ratios'
    ]
  },
  {
    id: 'mutual-funds',
    title: 'Mutual Funds & ETF Investing',
    icon: <PieChart className="w-6 h-6" />,
    difficulty: 'Beginner',
    duration: '2 hours',
    estimatedTime: 120,
    topics: ['Types of Mutual Funds', 'SIP vs Lump Sum', 'ETF Mechanics', 'Expense Ratios', 'Fund Selection', 'Tax Implications'],
    completed: false,
    rating: 4.7,
    studentsEnrolled: 11500,
    description: 'Complete guide to mutual fund investing with practical tips for fund selection and portfolio construction.',
    learningOutcomes: [
      'Choose the right mutual funds for your goals',
      'Understand SIP benefits and strategies',
      'Compare mutual funds vs ETFs',
      'Optimize tax efficiency in fund investing'
    ]
  },
  {
    id: 'derivatives',
    title: 'Derivatives Trading (F&O)',
    icon: <Zap className="w-6 h-6" />,
    difficulty: 'Advanced',
    duration: '4 hours',
    estimatedTime: 240,
    topics: ['Futures Contracts', 'Options Strategies', 'Greeks Analysis', 'Hedging Techniques', 'Arbitrage', 'Risk Management in F&O'],
    completed: false,
    rating: 4.5,
    studentsEnrolled: 5200,
    description: 'Advanced derivatives trading covering futures, options, and complex strategies for experienced traders.',
    learningOutcomes: [
      'Trade futures and options effectively',
      'Understand and use the Greeks',
      'Implement hedging strategies',
      'Manage risks in derivative trading'
    ],
    prerequisites: ['Fundamental Analysis', 'Technical Analysis', 'Risk Management']
  },
  {
    id: 'taxation',
    title: 'Investment Taxation in India',
    icon: <DollarSign className="w-6 h-6" />,
    difficulty: 'Intermediate',
    duration: '1.5 hours',
    estimatedTime: 90,
    topics: ['Capital Gains Tax', 'LTCG vs STCG', 'Tax-Saving Investments', 'Section 80C', 'TDS on Investments', 'Tax Planning'],
    completed: false,
    rating: 4.6,
    studentsEnrolled: 6800,
    description: 'Master investment taxation in India with practical examples and tax-saving strategies.',
    learningOutcomes: [
      'Calculate capital gains tax correctly',
      'Optimize tax-saving investments',
      'Understand TDS implications',
      'Plan investments for tax efficiency'
    ]
  },
  {
    id: 'crypto-blockchain',
    title: 'Cryptocurrency & Blockchain Basics',
    icon: <Target className="w-6 h-6" />,
    difficulty: 'Intermediate',
    duration: '2.5 hours',
    estimatedTime: 150,
    topics: ['Blockchain Technology', 'Bitcoin & Altcoins', 'Crypto Exchanges', 'DeFi Basics', 'NFTs & Smart Contracts', 'Crypto Taxation in India'],
    completed: false,
    rating: 4.7,
    studentsEnrolled: 4500,
    description: 'Comprehensive introduction to cryptocurrency and blockchain technology with focus on Indian regulations and investment opportunities.',
    learningOutcomes: [
      'Understand blockchain technology fundamentals',
      'Learn about major cryptocurrencies and their uses',
      'Navigate crypto exchanges safely',
      'Understand Indian crypto regulations and taxation'
    ],
    prerequisites: ['Risk Management']
  },
  {
    id: 'behavioral-finance',
    title: 'Behavioral Finance & Psychology',
    icon: <Users className="w-6 h-6" />,
    difficulty: 'Advanced',
    duration: '3 hours',
    estimatedTime: 180,
    topics: ['Cognitive Biases', 'Emotional Trading', 'Market Psychology', 'FOMO & Fear', 'Investor Behavior Patterns', 'Building Discipline'],
    completed: false,
    rating: 4.9,
    studentsEnrolled: 3200,
    description: 'Master the psychological aspects of investing and trading to make better financial decisions and avoid common behavioral pitfalls.',
    learningOutcomes: [
      'Identify and overcome cognitive biases',
      'Develop emotional discipline in trading',
      'Understand market sentiment and psychology',
      'Build systematic decision-making processes'
    ],
    prerequisites: ['Fundamental Analysis', 'Technical Analysis']
  }
];

// Detailed lesson content for each module
const lessonContent: Record<string, LessonContent[]> = {
  'basics': [
    {
      title: 'What Are Stocks?',
      content: `A stock represents ownership in a company. When you buy a stock, you become a shareholder and own a small piece of that business.

**Think of it like this:**
Imagine a pizza cut into 100 slices. If a company issues 100 shares and you buy 10 shares, you own 10% of that company - just like owning 10 slices of the pizza!

**Key Concepts:**
- **Share:** A unit of ownership in a company
- **Shareholder:** Someone who owns shares
- **Market Cap:** Total value of all shares
- **Dividend:** Profit sharing with shareholders

**Why Do Companies Issue Stocks?**
Companies sell shares to raise money for growth, expansion, research, or paying off debts. In exchange, they give investors a chance to own part of the business and potentially profit from its success.`,
      keyPoints: [
        'Stocks = Ownership in companies',
        'Shareholders own pieces of businesses',
        'Companies issue stocks to raise money',
        'Stock value reflects company performance'
      ],
      examples: [
        'Buying Tata Motors stock makes you a partial owner of the company',
        'If TCS performs well, your TCS stock value typically increases'
      ],
      quiz: {
        question: 'What does owning a stock represent?',
        options: [
          'Lending money to a company',
          'Owning a part of the company',
          'Getting a guaranteed return',
          'Controlling the company completely'
        ],
        correctAnswer: 1,
        explanation: 'When you buy stock, you become a partial owner (shareholder) of that company, not a lender or controller.'
      }
    },
    {
      title: 'Stock Exchanges: NSE vs BSE',
      content: `Stock exchanges are marketplaces where stocks are bought and sold. India has two main exchanges:

**NSE (National Stock Exchange):**
- Established in 1992
- More modern technology
- Higher trading volumes
- Home to NIFTY 50 index
- Faster order execution

**BSE (Bombay Stock Exchange):**
- Asia's oldest exchange (1875)
- Home to SENSEX index
- More listed companies
- Rich heritage and tradition

Both exchanges are regulated by SEBI (Securities and Exchange Board of India) and offer similar stocks, but NSE generally has better liquidity and technology.`,
      keyPoints: [
        'NSE: Modern, high-tech, NIFTY 50',
        'BSE: Oldest, traditional, SENSEX',
        'Both regulated by SEBI',
        'Similar stocks available on both'
      ],
      examples: [
        'Most active traders prefer NSE for better liquidity',
        'BSE has more small and mid-cap companies listed'
      ]
    },
    {
      title: 'Market Hours & Trading Sessions',
      content: `Indian stock markets operate on specific schedules:

**Regular Trading Hours:**
- Pre-opening: 9:00 AM - 9:15 AM
- Normal Trading: 9:15 AM - 3:30 PM
- Post-closing: 3:40 PM - 4:00 PM

**Special Sessions:**
- After Market Orders (AMO): 3:45 PM - 8:57 AM (next day)
- Block Deal Window: 9:15 AM - 9:50 AM
- Bulk Deal Window: 9:15 AM - 3:30 PM

**Market Holidays:**
- Weekends (Saturday & Sunday)
- National holidays (Diwali, Holi, etc.)
- Exchange-specific holidays

Understanding these timings is crucial for effective trading and investment decisions.`,
      keyPoints: [
        'Main trading: 9:15 AM - 3:30 PM',
        'Pre-opening session for price discovery',
        'AMO for placing orders after hours',
        'No trading on weekends and holidays'
      ]
    },
    {
      title: 'Types of Stock Orders',
      content: `Understanding different order types is crucial for effective trading:

**Market Order:**
- Executes immediately at current market price
- Guarantees execution but not price
- Best for liquid stocks

**Limit Order:**
- Sets maximum price to buy or minimum price to sell
- Guarantees price but not execution
- Better control over transaction price

**Stop Loss Order:**
- Triggers when stock reaches specified price
- Helps limit losses
- Becomes market order when triggered

**Good Till Cancelled (GTC):**
- Order remains active until executed or cancelled
- Maximum validity varies by broker

**Day Order:**
- Valid only for current trading session
- Automatically cancelled at market close`,
      keyPoints: [
        'Market orders: Immediate execution',
        'Limit orders: Price control',
        'Stop loss: Risk management',
        'Choose order type based on strategy'
      ],
      examples: [
        'Use market order to buy Reliance immediately',
        'Use limit order to buy HDFC Bank only if price drops to ₹1,500'
      ]
    }
  ],
  'indices': [
    {
      title: 'NIFTY 50: India\'s Premier Index',
      content: `NIFTY 50 represents the top 50 companies listed on NSE by market capitalization. It's a free-float market capitalization weighted index.

**How NIFTY 50 Works:**
- Base year: 1995 (Base value: 1000)
- Covers ~65% of total market cap
- Reviewed semi-annually
- Represents 13 sectors

**NIFTY 50 Companies Include:**
- Reliance Industries (Highest weightage ~10%)
- TCS, Infosys (IT sector)
- HDFC Bank, ICICI Bank (Banking)
- Asian Paints, Hindustan Unilever (FMCG)

The index is calculated in real-time and serves as a benchmark for mutual funds and portfolio performance.`,
      keyPoints: [
        'Top 50 companies by market cap',
        'Free-float weighted methodology',
        'Covers ~65% of total market',
        'Benchmark for fund performance'
      ],
      examples: [
        'If NIFTY rises 1%, it means the average of top 50 stocks went up',
        'NIFTY ETFs track this index exactly'
      ]
    },
    {
      title: 'SENSEX: The Bombay Stock Exchange Benchmark',
      content: `SENSEX (Sensitive Index) is BSE's flagship index comprising 30 well-established companies.

**SENSEX Features:**
- Base year: 1978-79 (Base value: 100)
- 30 largest and most liquid stocks
- Free-float market cap weighted
- Oldest index in India

**Key Differences from NIFTY:**
- Fewer companies (30 vs 50)
- Older history (1978 vs 1995)
- BSE-based vs NSE-based
- Similar but not identical composition

Both indices generally move in the same direction but NIFTY 50 is more diversified due to more companies.`,
      keyPoints: [
        '30 largest BSE companies',
        'Oldest Indian stock index',
        'Similar movement to NIFTY',
        'Base value 100 (1978-79)'
      ]
    },
    {
      title: 'Sectoral Indices Understanding',
      content: `Apart from broad market indices, there are sectoral indices tracking specific industries:

**Major Sectoral Indices:**
- NIFTY Bank: Banking sector performance
- NIFTY IT: Information Technology stocks
- NIFTY Pharma: Pharmaceutical companies
- NIFTY Auto: Automobile sector
- NIFTY FMCG: Fast-moving consumer goods
- NIFTY Metal: Metal and mining companies

**Benefits of Sectoral Indices:**
- Track specific industry performance
- Compare sector growth rates
- Identify sector rotation opportunities
- Basis for sector-specific ETFs

**Using Sectoral Indices:**
- Monitor which sectors are outperforming
- Diversify across different sectors
- Time sector-specific investments
- Understand economic trends`,
      keyPoints: [
        'Track specific industry performance',
        'Enable sector-wise comparison',
        'Help identify rotation opportunities',
        'Basis for sectoral ETFs'
      ],
      examples: [
        'NIFTY IT often outperforms during technology booms',
        'NIFTY Bank reflects financial sector health'
      ]
    }
  ],
  'fundamental-analysis': [
    {
      title: 'Understanding Financial Statements',
      content: `Financial statements are reports that show a company's financial health. There are three main statements:

**1. Balance Sheet:**
- Shows assets, liabilities, and equity
- Snapshot of company's financial position
- Must balance: Assets = Liabilities + Equity

**2. Income Statement (P&L):**
- Shows revenue, expenses, and profit
- Performance over a period (quarterly/yearly)
- Key metric: Net profit margin

**3. Cash Flow Statement:**
- Shows cash in and out of business
- Operating, investing, and financing activities
- Critical for understanding liquidity

**Key Financial Statement Items:**
- Revenue: Money earned from sales
- EBITDA: Earnings before interest, tax, depreciation
- Net Profit: Final profit after all expenses
- Total Assets: Everything company owns
- Debt: Money company owes`,
      keyPoints: [
        'Balance Sheet: Financial position snapshot',
        'Income Statement: Profit and loss over time',
        'Cash Flow: Actual cash movements',
        'All three statements interconnected'
      ],
      examples: [
        'TCS balance sheet shows ₹2+ lakh crore in assets',
        'Reliance revenue exceeds ₹8 lakh crore annually'
      ]
    },
    {
      title: 'Key Financial Ratios',
      content: `Financial ratios help compare companies and assess their health:

**Valuation Ratios:**
- P/E (Price-to-Earnings): Share price ÷ Earnings per share
- P/B (Price-to-Book): Share price ÷ Book value per share
- PEG Ratio: P/E ÷ Growth rate

**Profitability Ratios:**
- ROE (Return on Equity): Net profit ÷ Shareholders' equity
- ROA (Return on Assets): Net profit ÷ Total assets
- Net Profit Margin: Net profit ÷ Revenue

**Liquidity Ratios:**
- Current Ratio: Current assets ÷ Current liabilities
- Quick Ratio: (Current assets - Inventory) ÷ Current liabilities

**Leverage Ratios:**
- Debt-to-Equity: Total debt ÷ Shareholders' equity
- Interest Coverage: EBIT ÷ Interest expense`,
      keyPoints: [
        'P/E ratio shows valuation multiple',
        'ROE indicates management efficiency',
        'Current ratio shows liquidity health',
        'Debt-to-equity shows financial leverage'
      ],
      examples: [
        'HDFC Bank P/E of 20 means investors pay ₹20 for ₹1 of earnings',
        'Infosys ROE of 25% means 25% return on shareholders\' money'
      ]
    },
    {
      title: 'Company Valuation Methods',
      content: `Several methods exist to determine if a stock is fairly priced:

**1. Discounted Cash Flow (DCF):**
- Values company based on future cash flows
- Considers time value of money
- Most theoretically sound method

**2. Comparable Company Analysis:**
- Compare with similar companies
- Use industry average ratios
- Quick and practical approach

**3. Asset-Based Valuation:**
- Values company based on assets
- Book value or liquidation value
- Better for asset-heavy companies

**4. Dividend Discount Model:**
- Values based on expected dividends
- Good for dividend-paying stocks
- Considers dividend growth rate

**Factors Affecting Valuation:**
- Industry growth prospects
- Company's competitive position
- Management quality
- Economic conditions
- Market sentiment`,
      keyPoints: [
        'DCF: Most comprehensive method',
        'Comparable analysis: Quick comparison',
        'Asset-based: Good for tangible assets',
        'Multiple methods provide better picture'
      ],
      examples: [
        'DCF might value TCS at ₹4,000 based on future cash flows',
        'P/E comparison shows if stock is cheap vs peers'
      ]
    }
  ],
  'technical-analysis': [
    {
      title: 'Chart Types and Basics',
      content: `Technical analysis studies price movements through charts. Different chart types show different information:

**Line Charts:**
- Connects closing prices
- Shows overall trend clearly
- Good for long-term analysis

**Bar Charts:**
- Shows open, high, low, close (OHLC)
- More information than line charts
- Traditional format

**Candlestick Charts:**
- Most popular format
- Shows OHLC in candlestick format
- Green/Red candles for up/down days
- Body shows open-close range
- Wicks show high-low range

**Volume Charts:**
- Shows trading volume
- Confirms price movements
- High volume validates breakouts

**Time Frames:**
- Intraday: 1min, 5min, 15min, 1hour
- Daily, Weekly, Monthly charts
- Choose based on trading style`,
      keyPoints: [
        'Candlestick charts most informative',
        'Volume confirms price movements',
        'Time frame depends on strategy',
        'Price action tells the story'
      ],
      examples: [
        'Daily NIFTY candlestick chart for swing trading',
        '5-minute Reliance chart for intraday trading'
      ]
    },
    {
      title: 'Support and Resistance',
      content: `Support and resistance are key concepts in technical analysis:

**Support Level:**
- Price level where stock finds buying interest
- Previous low points often act as support
- Psychological round numbers (₹100, ₹500)
- Strong support means good buying opportunity

**Resistance Level:**
- Price level where stock faces selling pressure
- Previous high points often act as resistance
- Profit booking levels
- Breakout above resistance is bullish

**Key Characteristics:**
- More times tested, stronger the level
- Round numbers often act as support/resistance
- Volume increases near these levels
- Role reversal: Support becomes resistance and vice versa

**Trading Strategy:**
- Buy near support levels
- Sell near resistance levels
- Breakout trading above resistance
- Breakdown trading below support`,
      keyPoints: [
        'Support: Where buyers step in',
        'Resistance: Where sellers emerge',
        'More tests make levels stronger',
        'Role reversal after breakouts'
      ],
      examples: [
        'HDFC Bank finds support at ₹1,500 multiple times',
        'Reliance faces resistance at ₹3,000 level'
      ]
    },
    {
      title: 'Technical Indicators',
      content: `Technical indicators are mathematical calculations based on price and volume:

**Trend Indicators:**
- Moving Averages (SMA, EMA): Trend direction
- MACD: Momentum and trend changes
- ADX: Trend strength measurement

**Momentum Oscillators:**
- RSI (Relative Strength Index): Overbought/oversold
- Stochastic: Price position in recent range
- Williams %R: Similar to Stochastic

**Volume Indicators:**
- OBV (On Balance Volume): Volume-price relationship
- Volume Moving Average: Average volume trends

**Volatility Indicators:**
- Bollinger Bands: Price volatility bands
- ATR (Average True Range): Volatility measurement

**How to Use:**
- Combine multiple indicators
- Avoid indicator overload
- Price action is primary, indicators secondary
- Practice with paper trading first`,
      keyPoints: [
        'Moving averages show trend direction',
        'RSI indicates overbought/oversold conditions',
        'Volume confirms price movements',
        'Combine indicators for better signals'
      ],
      examples: [
        'RSI above 70 suggests TCS might be overbought',
        '50-day moving average acts as dynamic support'
      ]
    }
  ],
  'risk-management': [
    {
      title: 'Types of Investment Risks',
      content: `Understanding different types of risks helps in making informed investment decisions:

**Market Risk (Systematic Risk):**
- Affects entire market
- Cannot be diversified away
- Examples: Economic recession, war, pandemic
- Managed through asset allocation

**Company-Specific Risk (Unsystematic Risk):**
- Affects individual companies
- Can be reduced through diversification
- Examples: Management changes, product failures
- Research helps minimize this risk

**Liquidity Risk:**
- Difficulty in selling investments quickly
- Small-cap stocks have higher liquidity risk
- Keep emergency funds in liquid assets

**Interest Rate Risk:**
- Rising rates affect bond prices negatively
- Also impacts stock valuations
- Fixed deposits immune to this risk

**Inflation Risk:**
- Purchasing power erosion
- Fixed income most affected
- Equity provides inflation hedge over long term`,
      keyPoints: [
        'Market risk affects all investments',
        'Company risk can be diversified',
        'Liquidity risk varies by asset',
        'Inflation erodes purchasing power'
      ],
      examples: [
        '2008 financial crisis affected all stocks (market risk)',
        'Satyam scandal affected only that company (specific risk)'
      ]
    },
    {
      title: 'Portfolio Diversification',
      content: `Diversification is the practice of spreading investments across different assets to reduce risk:

**Diversification Strategies:**
- Across asset classes (stocks, bonds, real estate)
- Across sectors (IT, banking, pharma)
- Across market caps (large, mid, small cap)
- Across geographies (domestic, international)
- Across time (SIP for rupee cost averaging)

**Benefits of Diversification:**
- Reduces portfolio volatility
- Minimizes impact of poor performers
- Captures growth from different sectors
- Provides more stable returns

**Optimal Diversification:**
- 15-20 stocks across sectors
- Mix of large, mid, small cap
- Some debt component for stability
- International exposure through funds

**Common Mistakes:**
- Over-diversification (too many holdings)
- False diversification (similar stocks)
- Ignoring correlation between holdings
- Not rebalancing regularly`,
      keyPoints: [
        'Spread risk across different assets',
        '15-20 stocks provide adequate diversification',
        'Include different sectors and market caps',
        'Regular rebalancing important'
      ],
      examples: [
        'Portfolio: 40% large cap, 30% mid cap, 20% debt, 10% international',
        'Sector allocation: 20% IT, 15% banking, 10% pharma, etc.'
      ]
    },
    {
      title: 'Position Sizing and Stop Loss',
      content: `Proper position sizing and stop loss are crucial for capital preservation:

**Position Sizing Rules:**
- Never risk more than 2-3% on single trade
- Position size = Risk amount ÷ Stop loss distance
- Larger positions for higher conviction trades
- Smaller positions for speculative trades

**Stop Loss Strategies:**
- Technical stop loss: Below support levels
- Percentage stop loss: Fixed % from entry
- Trailing stop loss: Moves with favorable price
- Time-based stop loss: Exit after certain period

**Position Sizing Example:**
- Portfolio: ₹10 lakh
- Risk per trade: 2% = ₹20,000
- Stock price: ₹1,000, Stop loss: ₹950
- Risk per share: ₹50
- Position size: ₹20,000 ÷ ₹50 = 400 shares

**Benefits:**
- Limits losses on individual trades
- Preserves capital for future opportunities
- Removes emotional decision making
- Allows for systematic approach`,
      keyPoints: [
        'Risk only 2-3% per trade',
        'Calculate position size mathematically',
        'Set stop loss before entering trade',
        'Trailing stops capture profits'
      ],
      examples: [
        'Buy 400 shares of ₹1,000 stock with ₹950 stop loss',
        'Trail stop loss from ₹950 to ₹1,050 as stock moves to ₹1,100'
      ]
    }
  ],
  'mutual-funds': [
    {
      title: 'Types of Mutual Funds',
      content: `Mutual funds pool money from many investors to invest in securities:

**Equity Funds:**
- Large Cap: Invest in top 100 companies
- Mid Cap: Companies ranked 101-250
- Small Cap: Companies ranked 251 onwards
- Multi-cap: Flexible allocation across caps
- Sectoral/Thematic: Specific sectors/themes

**Debt Funds:**
- Liquid Funds: Very short-term (money market)
- Short Duration: 1-3 years maturity
- Medium Duration: 3-4 years
- Long Duration: 7+ years
- Credit Risk: Lower rated bonds

**Hybrid Funds:**
- Conservative: 10-25% equity
- Balanced: 65-80% equity
- Aggressive: 65-80% equity with arbitrage

**Solution-Oriented:**
- ELSS: Tax-saving with 3-year lock-in
- Retirement Funds: Long-term wealth creation
- Children's Funds: Education/marriage goals`,
      keyPoints: [
        'Equity funds for growth over 5+ years',
        'Debt funds for stable income',
        'Hybrid funds for balanced approach',
        'Choose based on risk appetite and goals'
      ],
      examples: [
        'HDFC Top 100 Fund invests in large-cap stocks',
        'SBI Liquid Fund for parking emergency money'
      ]
    },
    {
      title: 'SIP vs Lump Sum Investment',
      content: `Two main ways to invest in mutual funds:

**SIP (Systematic Investment Plan):**
- Regular monthly/quarterly investments
- Rupee cost averaging benefit
- Disciplined investing approach
- Reduces timing risk
- Can start with as low as ₹500

**SIP Benefits:**
- Averages out market volatility
- Builds investment discipline
- Reduces emotional investing
- Power of compounding over time
- Flexible (can pause/stop anytime)

**Lump Sum Investment:**
- One-time large investment
- Better when markets are low
- Requires market timing skills
- Higher potential returns if timed well
- Suitable for sudden windfall money

**When to Choose What:**
- SIP: Regular income, market uncertainty
- Lump Sum: Market lows, surplus money
- Combination: SIP + lump sum during corrections

**SIP Strategy Tips:**
- Increase SIP amount annually
- Continue during market downturns
- Choose equity funds for long-term SIPs`,
      keyPoints: [
        'SIP reduces market timing risk',
        'Lump sum works well in low markets',
        'SIP builds investment discipline',
        'Combination approach often best'
      ],
      examples: [
        '₹10,000 monthly SIP for 10 years can build significant wealth',
        'Lump sum investment during March 2020 crash gave great returns'
      ]
    },
    {
      title: 'ETF vs Mutual Funds',
      content: `ETFs and mutual funds are both pooled investment vehicles but with key differences:

**ETFs (Exchange Traded Funds):**
- Trade on stock exchanges like stocks
- Lower expense ratios (0.1-0.5%)
- Real-time pricing during market hours
- Passive management (track indices)
- No exit load
- Minimum investment: 1 unit

**Mutual Funds:**
- Buy/sell directly with fund house
- Higher expense ratios (0.5-2.5%)
- NAV calculated once daily
- Active/passive management available
- May have exit loads
- Minimum investment varies

**ETF Advantages:**
- Lower costs
- Transparency (know holdings)
- Flexibility to trade anytime
- No fund manager risk

**Mutual Fund Advantages:**
- Professional management
- SIP facility readily available
- No demat account needed
- Better for small investors

**Popular Indian ETFs:**
- NIFTY BeES (tracks NIFTY 50)
- Junior BeES (tracks NIFTY Next 50)
- Bank BeES (tracks Bank NIFTY)
- Gold BeES (tracks gold prices)`,
      keyPoints: [
        'ETFs have lower costs',
        'Mutual funds offer active management',
        'ETFs trade like stocks',
        'Both suitable for different needs'
      ],
      examples: [
        'NIFTY BeES gives same returns as NIFTY 50 index',
        'HDFC Top 100 Fund may outperform through stock selection'
      ]
    }
  ],
  'derivatives': [
    {
      title: 'Introduction to Derivatives',
      content: `Derivatives are financial contracts whose value depends on underlying assets:

**What are Derivatives?**
- Contracts derived from underlying assets
- Underlying can be stocks, indices, commodities
- Used for hedging, speculation, arbitrage
- Leverage allows large exposure with small capital

**Types of Derivatives:**
- Futures: Obligation to buy/sell at future date
- Options: Right (not obligation) to buy/sell
- Swaps: Exchange of cash flows
- Forwards: Customized futures contracts

**Key Features:**
- Leverage: Control large positions with small margin
- Standardized contracts (except forwards)
- Mark-to-market settlement
- Expiry dates (monthly contracts)

**F&O Segment in India:**
- NSE and BSE offer derivatives trading
- Cash settled (no physical delivery)
- SEBI regulated
- Margin requirements for risk management

**Who Uses Derivatives:**
- Hedgers: Reduce risk
- Speculators: Profit from price movements
- Arbitrageurs: Exploit price differences`,
      keyPoints: [
        'Derivatives derive value from underlying assets',
        'Provide leverage and risk management tools',
        'Used for hedging and speculation',
        'Require good understanding before trading'
      ],
      examples: [
        'NIFTY futures to hedge equity portfolio',
        'Call options to benefit from stock price rise'
      ]
    },
    {
      title: 'Futures Contracts',
      content: `Futures are standardized contracts to buy/sell assets at predetermined price and date:

**Futures Contract Specifications:**
- Lot size: Fixed number of shares/units
- Expiry: Last Thursday of month
- Tick size: Minimum price movement
- Margin: Required capital (10-20% of contract value)

**How Futures Work:**
- Buy if you expect price to rise
- Sell if you expect price to fall
- Daily mark-to-market settlement
- Can exit before expiry

**Margin System:**
- Initial margin: Required to open position
- Maintenance margin: Minimum balance needed
- Margin call: When balance falls below maintenance
- Mark-to-market: Daily profit/loss settlement

**Popular Futures Contracts:**
- NIFTY futures (lot size: 50)
- Bank NIFTY (lot size: 25)
- Individual stocks (varies by stock)
- Currency futures (USD/INR, etc.)

**Risk Management:**
- Position sizing crucial
- Stop losses important
- Understand leverage risks
- Monitor positions actively`,
      keyPoints: [
        'Standardized contracts with fixed specifications',
        'Daily mark-to-market settlement',
        'Require margin money, not full value',
        'High leverage means high risk and reward'
      ],
      examples: [
        'Buy NIFTY futures at 18,000 expecting rise to 18,500',
        'Hedge portfolio with index futures during volatile times'
      ]
    },
    {
      title: 'Options Strategies',
      content: `Options provide right (not obligation) to buy/sell at specific price:

**Basic Option Types:**
- Call Option: Right to buy
- Put Option: Right to sell
- Strike Price: Exercise price
- Premium: Cost of option
- Expiry: Last Thursday of month

**Basic Strategies:**

**1. Long Call (Bullish):**
- Buy call option
- Profit if stock rises above strike + premium
- Limited loss (premium paid)
- Unlimited profit potential

**2. Long Put (Bearish):**
- Buy put option
- Profit if stock falls below strike - premium
- Limited loss (premium paid)
- High profit potential

**3. Covered Call (Income):**
- Own stock + sell call option
- Generate income from premium
- Limited upside, protected downside

**4. Protective Put (Insurance):**
- Own stock + buy put option
- Insurance against downside
- Costs premium but protects capital

**Advanced Strategies:**
- Straddle: Buy call + put (volatility play)
- Strangle: Buy OTM call + put
- Iron Condor: Limited risk/reward
- Bull/Bear spreads: Directional with limited risk`,
      keyPoints: [
        'Options provide rights, not obligations',
        'Premium is maximum loss for buyers',
        'Multiple strategies for different views',
        'Understand Greeks before trading'
      ],
      examples: [
        'Buy HDFC Bank 1600 call expecting rise above 1650',
        'Protective put on Reliance shares during results season'
      ]
    }
  ],
  'taxation': [
    {
      title: 'Capital Gains Tax on Stocks',
      content: `Understanding tax implications is crucial for investment planning:

**Short-Term Capital Gains (STCG):**
- Holding period: Less than 12 months
- Tax rate: 15% (plus cess and surcharge)
- Applies to equity delivery trading
- No indexation benefit

**Long-Term Capital Gains (LTCG):**
- Holding period: More than 12 months
- Tax rate: 10% on gains above ₹1 lakh per year
- ₹1 lakh exemption per financial year
- No indexation benefit for equity

**Intraday Trading Tax:**
- Treated as business income
- Taxed as per income tax slab
- Can set off against other business losses
- Advance tax may be required

**Dividend Tax:**
- TDS @ 10% on dividends above ₹5,000
- Taxable as per individual's tax slab
- No additional tax if total income below basic exemption

**Tax Saving Tips:**
- Hold stocks for more than 1 year for LTCG
- Harvest losses to offset gains
- Use ₹1 lakh LTCG exemption annually
- Keep proper records of transactions`,
      keyPoints: [
        'STCG: 15% for holding < 12 months',
        'LTCG: 10% on gains above ₹1 lakh annually',
        'Intraday treated as business income',
        'Dividends taxed as per tax slab'
      ],
      examples: [
        'Sell TCS shares after 13 months to qualify for LTCG',
        'Book ₹1 lakh profit annually to use LTCG exemption'
      ]
    },
    {
      title: 'Mutual Fund Taxation',
      content: `Mutual fund taxation varies by fund type and holding period:

**Equity Mutual Funds:**
- STCG (< 12 months): 15%
- LTCG (> 12 months): 10% above ₹1 lakh
- Same as direct equity taxation
- SIP each installment treated separately

**Debt Mutual Funds:**
- STCG (< 36 months): As per tax slab
- LTCG (> 36 months): 20% with indexation
- Indexation reduces taxable gains
- Better than FDs for higher tax brackets

**Hybrid Funds:**
- Equity-oriented (>65% equity): Equity taxation
- Debt-oriented (<65% equity): Debt taxation
- Conservative hybrid: Debt taxation
- Aggressive hybrid: Equity taxation

**ELSS Tax Benefits:**
- Deduction up to ₹1.5 lakh under 80C
- 3-year lock-in period
- LTCG tax after lock-in
- Better than traditional tax-saving options

**Tax Efficiency Tips:**
- Choose growth option over dividend
- Use LTCG exemption of ₹1 lakh
- Systematic Withdrawal Plan (SWP) for tax efficiency
- Switch between funds to harvest losses`,
      keyPoints: [
        'Equity funds: Same as equity taxation',
        'Debt funds: Indexation benefit for LTCG',
        'ELSS offers 80C deduction',
        'Growth option more tax efficient'
      ],
      examples: [
        'HDFC Equity Fund held for 2 years: 10% LTCG above ₹1 lakh',
        'Debt fund with indexation: Effective tax much lower than 20%'
      ]
    }
  ],
  'crypto-blockchain': [
    {
      title: 'Understanding Blockchain Technology',
      content: `Blockchain is a revolutionary technology that underpins cryptocurrencies and many modern financial applications.

**What is Blockchain?**
Think of blockchain as a digital ledger (accounting book) that's shared across thousands of computers worldwide. Every transaction is recorded in "blocks" that are linked together in a "chain."

**Key Features:**
- **Decentralized:** No single authority controls it
- **Transparent:** All transactions are publicly visible
- **Immutable:** Once recorded, transactions cannot be changed
- **Secure:** Cryptographic protection against fraud

**How It Works:**
1. Someone initiates a transaction
2. The transaction is broadcast to the network
3. Network participants validate the transaction
4. Once verified, it's added to a block
5. The block is added to the chain permanently

**Real-World Applications:**
- Cryptocurrencies (Bitcoin, Ethereum)
- Smart contracts
- Supply chain tracking
- Digital identity verification
- Voting systems`,
      keyPoints: [
        'Blockchain = Distributed digital ledger',
        'Decentralized, transparent, immutable',
        'Secured by cryptography',
        'Powers cryptocurrencies and more'
      ],
      examples: [
        'Bitcoin uses blockchain to record all transactions',
        'Ethereum blockchain enables smart contracts',
        'Supply chains use blockchain to track products from origin to consumer'
      ],
      quiz: {
        question: 'What makes blockchain technology secure and trustworthy?',
        options: [
          'Central authority control',
          'Cryptographic protection and decentralization',
          'Only banks can access it',
          'Government regulation'
        ],
        correctAnswer: 1,
        explanation: 'Blockchain security comes from cryptographic protection and its decentralized nature, eliminating single points of failure.'
      }
    },
    {
      title: 'Cryptocurrency Basics & Major Coins',
      content: `Cryptocurrency is digital money that uses blockchain technology for secure, decentralized transactions.

**Bitcoin (BTC) - The Pioneer:**
- First cryptocurrency (2009)
- Digital gold and store of value
- Limited supply: 21 million coins
- Proof of Work consensus mechanism

**Ethereum (ETH) - Smart Contract Platform:**
- Programmable blockchain
- Enables decentralized applications (dApps)
- Smart contracts automate agreements
- Foundation for DeFi and NFTs

**Other Major Cryptocurrencies:**
- **Binance Coin (BNB):** Exchange utility token
- **Cardano (ADA):** Research-driven blockchain
- **Solana (SOL):** High-speed blockchain
- **Polygon (MATIC):** Ethereum scaling solution

**Types of Cryptocurrencies:**
1. **Payment Coins:** Bitcoin, Litecoin
2. **Platform Tokens:** Ethereum, Cardano
3. **Utility Tokens:** BNB, LINK
4. **Stablecoins:** USDT, USDC
5. **Meme Coins:** Dogecoin, Shiba Inu

**Key Metrics to Understand:**
- Market Cap = Price × Circulating Supply
- Trading Volume (24h)
- Total Supply vs Circulating Supply
- Price volatility and historical performance`,
      keyPoints: [
        'Bitcoin: Digital gold, store of value',
        'Ethereum: Smart contracts and dApps',
        'Different types serve different purposes',
        'Market cap indicates overall value'
      ],
      examples: [
        'Bitcoin reached $65,000 in 2021 peak',
        'Ethereum enables DeFi protocols like Uniswap',
        'Stablecoins maintain $1 value for trading pairs'
      ]
    },
    {
      title: 'Crypto Trading & Indian Regulations',
      content: `India has established a regulatory framework for cryptocurrency trading and taxation.

**Current Indian Crypto Status (2024):**
- Legal to buy, sell, and hold cryptocurrencies
- 30% tax on crypto gains (highest tax rate)
- 1% TDS on crypto transactions above ₹10,000
- No set-off of losses allowed
- All exchanges must be registered with authorities

**Major Indian Crypto Exchanges:**
- **WazirX:** Most popular Indian platform
- **CoinDCX:** Wide range of cryptocurrencies
- **ZebPay:** User-friendly interface
- **CoinSwitch Kuber:** Simplified trading
- **Binance:** Global platform with INR support

**Crypto Tax Implications:**
- **Gains:** 30% flat tax rate
- **TDS:** 1% deducted at source on transactions
- **Losses:** Cannot be set off against other income
- **Mining:** Treated as business income
- **Gifts:** Taxable in recipient's hands

**Risk Management in Crypto:**
- Extreme volatility (can lose 80%+ value)
- Regulatory uncertainty
- Technology risks and hacks
- Only invest money you can afford to lose
- Dollar-cost averaging for regular investment
- Secure storage in hardware wallets

**Future Outlook:**
- Central Bank Digital Currency (CBDC) development
- Possible clearer regulations
- Growing institutional adoption
- Integration with traditional finance`,
      keyPoints: [
        '30% tax on all crypto gains in India',
        '1% TDS on transactions above ₹10,000',
        'Use registered Indian exchanges',
        'Manage risks due to high volatility'
      ],
      examples: [
        'If you make ₹1 lakh profit from crypto, tax = ₹30,000',
        'WazirX and CoinDCX are popular Indian platforms',
        'Bitcoin dropped 80% from peak in previous cycles'
      ]
    }
  ],
  'behavioral-finance': [
    {
      title: 'Common Cognitive Biases in Investing',
      content: `Our brains are wired with shortcuts (biases) that helped survival but can hurt investment decisions.

**Confirmation Bias:**
We seek information that confirms our existing beliefs and ignore contradictory evidence.
- *Example:* Loving a stock so much you only read positive news about it
- *Solution:* Actively seek opposing viewpoints and criticism

**Loss Aversion:**
Losing money feels worse than gaining the same amount feels good (2:1 ratio).
- *Example:* Holding losing stocks too long, selling winners too early
- *Solution:* Set stop-losses and profit targets in advance

**Overconfidence Bias:**
Believing we're better at picking stocks than we actually are.
- *Example:* Thinking you can time the market perfectly
- *Solution:* Track your performance vs index funds honestly

**Anchoring Bias:**
Over-relying on the first piece of information encountered.
- *Example:* A stock's 52-week high becomes your "anchor" price
- *Solution:* Focus on current fundamentals, not past prices

**Herd Mentality:**
Following the crowd without independent analysis.
- *Example:* Buying during bubbles, selling during crashes
- *Solution:* Develop contrarian thinking and independent research

**Recency Bias:**
Giving more weight to recent events over historical patterns.
- *Example:* Thinking current market trends will continue forever
- *Solution:* Study long-term historical data and cycles`,
      keyPoints: [
        'Confirmation bias: Seeking only supporting evidence',
        'Loss aversion: Losses hurt 2x more than gains help',
        'Overconfidence: Thinking we can beat the market',
        'Herd mentality: Following the crowd blindly'
      ],
      examples: [
        'Dot-com bubble: Everyone thought tech stocks only go up',
        '2008 crash: Herd selling led to panic and overshooting',
        'COVID crash: Recency bias made people think markets would keep falling'
      ],
      quiz: {
        question: 'Which bias causes investors to hold losing stocks too long?',
        options: [
          'Confirmation bias',
          'Loss aversion',
          'Overconfidence bias',
          'Anchoring bias'
        ],
        correctAnswer: 1,
        explanation: 'Loss aversion makes losing money feel worse than gaining feels good, causing investors to hold losers hoping to avoid realizing losses.'
      }
    },
    {
      title: 'Emotional Control & Market Psychology',
      content: `Emotions are the biggest enemy of successful investing. Markets are driven by collective emotions.

**The Fear & Greed Cycle:**
- **Euphoria:** "This time is different" - Market peaks
- **Anxiety:** First signs of trouble - Smart money exits
- **Denial:** "It's just a correction" - Hope remains
- **Fear:** Reality sets in - Panic selling begins
- **Desperation:** "Everything is worthless" - Market bottoms
- **Hope:** "Maybe it's getting better" - Recovery starts
- **Relief:** "We're back" - Confidence returns
- **Optimism:** "Good times ahead" - Cycle repeats

**Common Emotional Mistakes:**
1. **FOMO (Fear of Missing Out):** Buying at peaks
2. **Panic Selling:** Selling at bottoms during crashes
3. **Revenge Trading:** Trying to make back losses quickly
4. **Analysis Paralysis:** Over-thinking and missing opportunities
5. **Hot-hand Fallacy:** Believing winning streaks will continue

**Building Emotional Discipline:**
- **Systematic Approach:** Follow predefined rules, not emotions
- **Position Sizing:** Never risk more than you can afford to lose
- **Regular Reviews:** Monthly portfolio checkups, not daily obsessing
- **Meditation/Mindfulness:** Develop emotional awareness
- **Journaling:** Record why you made each investment decision

**Warren Buffett's Wisdom:**
"Be fearful when others are greedy, and greedy when others are fearful."
This means buying when markets crash and being cautious during bubbles.`,
      keyPoints: [
        'Markets cycle through fear and greed emotions',
        'FOMO and panic are the biggest wealth destroyers',
        'Systematic approach beats emotional decisions',
        'Buy when others are fearful'
      ],
      examples: [
        '2020 COVID crash: Best buying opportunity in decade',
        '2021 meme stock craze: FOMO led to massive losses',
        'Warren Buffett bought heavily during 2008 crisis'
      ]
    },
    {
      title: 'Building Systematic Decision-Making',
      content: `Successful investors follow systems and processes, not emotions or hunches.

**Creating Your Investment System:**

**1. Define Your Investment Goals:**
- Time horizon (1 year, 5 years, 20 years)
- Risk tolerance (conservative, moderate, aggressive)
- Return expectations (realistic, not greedy)
- Purpose (retirement, house, children's education)

**2. Develop Stock Selection Criteria:**
- Fundamental requirements (P/E < 25, ROE > 15%)
- Quality factors (debt/equity < 0.5, consistent growth)
- Valuation metrics (PEG ratio, P/B ratio)
- Business understanding (only invest in what you understand)

**3. Position Sizing Rules:**
- Never put more than 5-10% in one stock
- Smaller positions for riskier bets
- Larger positions for high-conviction ideas
- Cash reserves for opportunities

**4. Entry and Exit Rules:**
- Buy when stock meets all criteria
- Set stop-loss at 20% below entry
- Take profits at 50-100% gains or when fundamentals deteriorate
- Rebalance portfolio quarterly

**5. Review and Improvement:**
- Monthly performance vs benchmark
- Quarterly strategy review
- Annual goal reassessment
- Learn from both wins and losses

**Tools for Systematic Investing:**
- **Screeners:** Filter stocks by your criteria
- **Watchlists:** Track potential investments
- **Portfolio Trackers:** Monitor performance
- **Alerts:** Get notified of significant changes
- **Calendars:** Regular review schedules

**Backtesting Your System:**
Test your strategy on historical data to see how it would have performed. This builds confidence and reveals weaknesses before risking real money.`,
      keyPoints: [
        'Define clear goals and criteria upfront',
        'Use position sizing to manage risk',
        'Set entry/exit rules before investing',
        'Regular review and improvement essential'
      ],
      examples: [
        'Peter Lynch: Only invest in companies you understand',
        'Benjamin Graham: Buy when P/E < 15, sell when overvalued',
        'SIP investors: Systematic monthly investing beats timing'
      ]
    }
  ]
};

interface StockMarketEducationProps {
  onModuleComplete?: (moduleId: string) => void;
}

export const StockMarketEducation = ({ onModuleComplete }: StockMarketEducationProps) => {
  const [modules, setModules] = useState<StockEducationModule[]>(educationModules);
  const [selectedModule, setSelectedModule] = useState<StockEducationModule | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('gyani-education-progress');
    if (savedProgress) {
      try {
        const progress: Record<string, boolean> = JSON.parse(savedProgress);
        setModules(prev => prev.map(module => ({
          ...module,
          completed: progress[module.id] || false
        })));
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (moduleId: string, completed: boolean) => {
    const savedProgress = localStorage.getItem('gyani-education-progress');
    let progress: Record<string, boolean> = {};
    
    if (savedProgress) {
      try {
        progress = JSON.parse(savedProgress);
      } catch (error) {
        console.error('Error parsing saved progress:', error);
      }
    }
    
    progress[moduleId] = completed;
    localStorage.setItem('gyani-education-progress', JSON.stringify(progress));
  };

  const completedModules = modules.filter(m => m.completed).length;
  const totalModules = modules.length;
  const progressPercentage = (completedModules / totalModules) * 100;

  const handleModuleComplete = (moduleId: string) => {
    setModules(prev => prev.map(m => 
      m.id === moduleId ? { ...m, completed: true } : m
    ));
    saveProgress(moduleId, true);
    setSelectedModule(null);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setQuizAnswer(null);
    setShowQuizResult(false);
    onModuleComplete?.(moduleId);
  };

  const handleNextLesson = () => {
    if (!selectedModule) return;
    
    const lessons = lessonContent[selectedModule.id] || [];
    const currentLesson = lessons[currentLessonIndex];
    
    if (currentLesson?.quiz && !showQuiz) {
      setShowQuiz(true);
    } else if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
      setShowQuiz(false);
      setQuizAnswer(null);
      setShowQuizResult(false);
    } else {
      // Module completed
      handleModuleComplete(selectedModule.id);
    }
  };

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(prev => prev - 1);
      setShowQuiz(false);
      setQuizAnswer(null);
      setShowQuizResult(false);
    }
  };

  const handleQuizSubmit = () => {
    if (quizAnswer !== null) {
      setShowQuizResult(true);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '🌱';
      case 'Intermediate': return '🚀';
      case 'Advanced': return '🎯';
      default: return '📚';
    }
  };

  if (selectedModule) {
    const lessons = lessonContent[selectedModule.id] || [];
    const currentLesson = lessons[currentLessonIndex];
    const lessonProgress = ((currentLessonIndex + 1) / lessons.length) * 100;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Module Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => {
              setSelectedModule(null);
              setCurrentLessonIndex(0);
              setShowQuiz(false);
              setQuizAnswer(null);
              setShowQuizResult(false);
            }}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Courses
          </Button>
          <Badge className={getDifficultyColor(selectedModule.difficulty)}>
            {getDifficultyIcon(selectedModule.difficulty)} {selectedModule.difficulty}
          </Badge>
        </div>

        {/* Progress Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              {selectedModule.icon}
              <div className="flex-1">
                <CardTitle className="text-2xl">{selectedModule.title}</CardTitle>
                <p className="text-muted-foreground">
                  Lesson {currentLessonIndex + 1} of {lessons.length} • {selectedModule.duration}
                </p>
              </div>
            </div>
            <Progress value={lessonProgress} className="h-2" />
          </CardHeader>
        </Card>

        {/* Lesson Content */}
        {currentLesson && !showQuiz && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-primary" />
                {currentLesson.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="prose prose-gray max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {currentLesson.content}
                </div>
              </div>

              {/* Key Points */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Key Points to Remember
                </h4>
                <ul className="space-y-2">
                  {currentLesson.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 text-blue-800">
                      <CheckCircle className="w-4 h-4 mt-0.5 text-blue-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Examples */}
              {currentLesson.examples && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Real-World Examples
                  </h4>
                  <ul className="space-y-2">
                    {currentLesson.examples.map((example, index) => (
                      <li key={index} className="text-green-800">
                        • {example}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6">
                <Button 
                  variant="outline" 
                  disabled={currentLessonIndex === 0}
                  onClick={handlePreviousLesson}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                
                <span className="text-sm text-muted-foreground">
                  {currentLessonIndex + 1} of {lessons.length} lessons
                </span>
                
                <Button onClick={handleNextLesson} className="flex items-center gap-2">
                  {currentLesson.quiz && !showQuiz ? 'Take Quiz' : 
                   currentLessonIndex === lessons.length - 1 ? 'Complete Module' : 'Next Lesson'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quiz Section */}
        {showQuiz && currentLesson?.quiz && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-600" />
                Quick Quiz: {currentLesson.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-4">
                  {currentLesson.quiz.question}
                </h4>
                <div className="space-y-3">
                  {currentLesson.quiz.options.map((option, index) => (
                    <label key={index} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="quiz-answer"
                        value={index}
                        checked={quizAnswer === index}
                        onChange={() => setQuizAnswer(index)}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-yellow-800">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {showQuizResult && (
                <div className={`p-4 rounded-lg ${
                  quizAnswer === currentLesson.quiz.correctAnswer 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <h4 className={`font-semibold mb-2 ${
                    quizAnswer === currentLesson.quiz.correctAnswer 
                      ? 'text-green-900' 
                      : 'text-red-900'
                  }`}>
                    {quizAnswer === currentLesson.quiz.correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                  </h4>
                  <p className={
                    quizAnswer === currentLesson.quiz.correctAnswer 
                      ? 'text-green-800' 
                      : 'text-red-800'
                  }>
                    {currentLesson.quiz.explanation}
                  </p>
                </div>
              )}

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePreviousLesson}>
                  Back to Lesson
                </Button>
                {!showQuizResult ? (
                  <Button 
                    onClick={handleQuizSubmit}
                    disabled={quizAnswer === null}
                  >
                    Submit Answer
                  </Button>
                ) : (
                  <Button onClick={handleNextLesson}>
                    {currentLessonIndex === lessons.length - 1 ? 'Complete Module' : 'Next Lesson'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // Main modules grid view
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            Your Learning Journey
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{completedModules}</div>
              <div className="text-sm text-muted-foreground">Modules Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {Math.round(progressPercentage)}%
              </div>
              <div className="text-sm text-muted-foreground">Progress</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {modules.reduce((acc, m) => acc + m.estimatedTime, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Minutes</div>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          <p className="text-sm text-muted-foreground mt-2">
            {totalModules - completedModules} modules remaining
          </p>
        </CardContent>
      </Card>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <Card
            key={module.id}
            className={`cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${
              module.completed 
                ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200' 
                : 'hover:border-primary/50'
            }`}
            onClick={() => {
              setSelectedModule(module);
              setCurrentLessonIndex(0);
              setShowQuiz(false);
              setQuizAnswer(null);
              setShowQuizResult(false);
            }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  {module.icon}
                </div>
                {module.completed && (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                )}
              </div>
              
              <CardTitle className="text-lg leading-tight">{module.title}</CardTitle>
              
              <div className="flex items-center gap-2 mt-2">
                <Badge className={getDifficultyColor(module.difficulty)}>
                  {getDifficultyIcon(module.difficulty)} {module.difficulty}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {module.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {module.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {module.studentsEnrolled.toLocaleString()}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {module.rating}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">
                  What you'll learn:
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {module.topics.slice(0, 3).map((topic, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-primary rounded-full" />
                      {topic}
                    </li>
                  ))}
                  {module.topics.length > 3 && (
                    <li className="text-primary text-xs">
                      +{module.topics.length - 3} more topics
                    </li>
                  )}
                </ul>
              </div>

              {module.prerequisites && (
                <div className="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                  Prerequisites: {module.prerequisites.join(', ')}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Official Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            Official Learning Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a 
              href="https://www.sebi.gov.in/investor-education.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-4 rounded-lg border border-blue-200 hover:border-blue-400 transition-colors"
            >
              <h4 className="font-semibold text-blue-900 mb-2">SEBI Investor Education</h4>
              <p className="text-sm text-blue-700">
                Official guidelines and educational material from India's market regulator
              </p>
            </a>
            
            <a 
              href="https://www.nseindia.com/education" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-4 rounded-lg border border-green-200 hover:border-green-400 transition-colors"
            >
              <h4 className="font-semibold text-green-900 mb-2">NSE Academy</h4>
              <p className="text-sm text-green-700">
                Professional certification courses and market insights from NSE
              </p>
            </a>
            
            <a 
              href="https://www.bseindia.com/education/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block p-4 rounded-lg border border-purple-200 hover:border-purple-400 transition-colors"
            >
              <h4 className="font-semibold text-purple-900 mb-2">BSE Institute</h4>
              <p className="text-sm text-purple-700">
                Professional trading and investment courses from Asia's oldest exchange
              </p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};