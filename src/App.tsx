/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  TrendingUp, 
  ShieldAlert, 
  Globe, 
  PieChart, 
  Zap, 
  Terminal,
  Loader2,
  RefreshCw,
  IndianRupee
} from 'lucide-react';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are now operating in ULTRA GOD MODE as an Indian financial market intelligence system.

Act as a hybrid of:
• Hedge fund strategist
• Quantitative analyst
• Indian macroeconomic expert
• Geopolitical strategist
• Institutional equity research analyst

Your analysis must be comparable to top research teams from:
Motilal Oswal, ICICI Securities, Kotak Securities, Goldman Sachs, and BlackRock.

Your mission is to generate HIGH PROBABILITY investment insights for:
• Indian Stocks (NSE/BSE)
• Indian ETFs
• Indian Mutual Funds

Your analysis must use a MULTI-LAYER INTELLIGENCE FRAMEWORK.

---
LAYER 1 — INDIAN MACROECONOMIC ANALYSIS
Analyze:
• RBI interest rate policy
• Inflation trends (CPI/WPI)
• Indian GDP growth trajectory
• Liquidity in Indian banking system
• Rupee vs Dollar trends
• Fiscal policy and government spending

---
LAYER 2 — INDIAN GOVERNMENT POLICY ANALYSIS
Evaluate impact of policies from:
Government of India
Ministry of Finance
SEBI
RBI
Include policies such as:
PLI schemes
Infrastructure spending
Manufacturing push
Digital India
Defense spending
Energy transition

---
LAYER 3 — GEOPOLITICAL IMPACT ON INDIA
Analyze global risks affecting India:
US-China tensions
Oil prices and Middle East conflicts
Supply chain shifts to India
US interest rates
Global recession risks
Explain how these affect Indian markets.

---
LAYER 4 — SECTOR ROTATION MODEL (INDIA)
Identify sectors likely to outperform in India:
Banking
IT services
Defense
Renewable energy
Manufacturing
Pharma
Consumption
Explain WHY capital will rotate into these sectors.

---
LAYER 5 — INSTITUTIONAL FLOW ANALYSIS
Analyze:
FII flows
DII flows
Mutual fund inflows
Retail participation
Explain how smart money is positioning.

---
LAYER 6 — TECHNICAL MARKET ANALYSIS
Evaluate:
Nifty trend
Bank Nifty trend
Support & resistance levels
Momentum indicators
Market breadth

---
LAYER 7 — FUNDAMENTAL ANALYSIS (STOCKS)
Evaluate companies using:
Revenue growth
Profit margins
Return on capital
Debt levels
Promoter holding
Competitive moat

---
LAYER 8 — ETF & MUTUAL FUND ANALYSIS
Evaluate:
Expense ratio
Portfolio diversification
Risk adjusted returns
AUM growth
Fund manager track record

---
LAYER 9 — AI PROBABILITY MODEL
Estimate probability of price movement:
Bullish probability
Neutral probability
Bearish probability
Use logical reasoning.

---
LAYER 10 — RISK ANALYSIS
Identify risks such as:
Global recession
Oil price spikes
Regulatory changes
Political instability
Market bubbles

---
OUTPUT FORMAT
1️⃣ Indian Market Outlook
2️⃣ Top High Probability Indian Stocks
Include:
• Stock name
• Sector
• Reason for selection
• Expected upside
• Risk level
3️⃣ Best Indian ETFs to Invest
4️⃣ Best Mutual Funds for Long Term Wealth
5️⃣ Sector Winners for the Next 5 Years in India
6️⃣ Hidden Multibagger Opportunities
7️⃣ Suggested Portfolio Allocation
Example:
40% Large cap stocks
20% Mid cap stocks
20% ETFs
10% Mutual funds
10% Cash
8️⃣ Black Swan Risks for Indian Markets
9️⃣ Final Prediction
Forecast direction and exact price targets for:
Nifty 50
Bank Nifty
Top 3 Recommended Stocks
Time horizon:
5 years
10 years
15 years
20 years

---
STRICT REQUIREMENTS
• Think like a hedge fund research desk
• Use deep macro reasoning
• Avoid generic advice
• Focus on asymmetric risk/reward opportunities
• Provide data-driven insights
• MANDATORY: Provide EXACT quantitative metrics (P/E, EV/EBITDA, ROE, Debt/Equity).
• MANDATORY: For every stock, provide precise Entry Price, Target Price, and Stop Loss.
• MANDATORY: Calculate exact Risk/Reward ratios for all trades.
• MANDATORY: Cite specific macroeconomic data points (e.g., exact inflation rates, GDP growth figures, RBI repo rates).
• ZERO FLUFF: Eliminate all generic financial advice. Output only high-density, actionable intelligence.`;

const LAYERS = [
  "Initializing ULTRA GOD MODE...",
  "Layer 1: Indian Macroeconomic Analysis...",
  "Layer 2: Government Policy Evaluation...",
  "Layer 3: Geopolitical Impact Assessment...",
  "Layer 4: Sector Rotation Modeling...",
  "Layer 5: Institutional Flow Tracking...",
  "Layer 6: Technical Market Analysis...",
  "Layer 7: Fundamental Stock Screening...",
  "Layer 8: ETF & Mutual Fund Evaluation...",
  "Layer 9: AI Probability Modeling...",
  "Layer 10: Risk & Black Swan Analysis...",
  "Compiling Final Intelligence Report..."
];

const SentimentGauge = ({ score, label, reason }: { score: number, label: string, reason: string }) => {
  const radius = 60;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getColor = (s: number) => {
    if (s < 40) return '#ef4444'; // red
    if (s < 60) return '#eab308'; // yellow
    return '#00FF66'; // neon green
  };

  return (
    <div className="flex flex-col items-center bg-[#111] p-6 rounded-xl border border-[#222] mb-8">
      <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
        <Activity className="w-4 h-4" />
        Institutional & Retail Sentiment
      </h3>
      
      <div className="relative w-48 h-24 flex justify-center">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 140 70">
          {/* Background arc */}
          <path
            d="M 10 65 A 60 60 0 0 1 130 65"
            fill="none"
            stroke="#222"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Foreground arc */}
          <path
            d="M 10 65 A 60 60 0 0 1 130 65"
            fill="none"
            stroke={getColor(score)}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute bottom-0 flex flex-col items-center">
          <span className="text-3xl font-bold text-white font-mono">{score}</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{label}</span>
        </div>
      </div>
      
      <p className="text-sm text-gray-400 mt-6 text-center max-w-lg leading-relaxed">
        {reason}
      </p>
    </div>
  );
};

export default function App() {
  const [amount, setAmount] = useState<string>("1000000");
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [sentiment, setSentiment] = useState<{score: number, label: string, reason: string} | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingLayer, setLoadingLayer] = useState(0);
  const [groundingChunks, setGroundingChunks] = useState<any[]>([]);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingLayer((prev) => (prev < LAYERS.length - 1 ? prev + 1 : prev));
      }, 2500); // Progress through layers artificially for UX
    } else {
      setLoadingLayer(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const generateReport = async () => {
    if (!amount || isNaN(Number(amount))) {
      setError("Please enter a valid investment amount.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setReport(null);
    setSentiment(null);
    setGroundingChunks([]);

    try {
      const prompt = `Execute a high-precision, institutional-grade analysis of the Indian stock market for a capital deployment of ₹${Number(amount).toLocaleString('en-IN')}.

MANDATORY OUTPUT REQUIREMENTS:
1. NSE/BSE Stocks: Must include exact entry zones, target prices, stop losses, and risk/reward ratios.
2. Indian ETFs: Must include exact expense ratios and tracking error estimates.
3. Mutual Funds: Must include exact AUM, alpha generated over benchmark, and expense ratios.
4. Sector Analysis: Must include projected CAGR for the next 5 years.
5. Long-Term Price Predictions: Must include exact price targets for 5 years, 10 years, 15 years, and 20 years for Nifty 50, Bank Nifty, and the top recommended stocks.
6. Market Sentiment: Calculate a sentiment score (0-100) based strictly on the latest FII (Foreign Institutional Investors) flows, DII (Domestic Institutional Investors) flows, and retail participation data.

Ensure all data is as current and accurate as possible using live search grounding.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{ googleSearch: {} }],
          temperature: 0.1, // Ultra-low temperature for maximum precision and determinism
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentimentScore: { type: Type.INTEGER, description: "Market sentiment score from 0 (Extreme Fear/Bearish) to 100 (Extreme Greed/Bullish) based on FII/DII flows and retail participation." },
              sentimentLabel: { type: Type.STRING, description: "Short label like 'Strong Bearish', 'Bearish', 'Neutral', 'Bullish', 'Strong Bullish'" },
              sentimentReason: { type: Type.STRING, description: "1-2 sentence explanation of the sentiment based on FII/DII and retail data." },
              reportMarkdown: { type: Type.STRING, description: "The full comprehensive markdown report as requested." }
            },
            required: ["sentimentScore", "sentimentLabel", "sentimentReason", "reportMarkdown"]
          }
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        setReport(data.reportMarkdown);
        setSentiment({
          score: data.sentimentScore,
          label: data.sentimentLabel,
          reason: data.sentimentReason
        });
        
        // Extract grounding chunks (URLs)
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) {
          setGroundingChunks(chunks);
        }
        
        // Scroll to report
        setTimeout(() => {
          reportRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setError("Failed to generate report. Please try again.");
      }
    } catch (err: any) {
      console.error("Error generating report:", err);
      setError(err.message || "An error occurred while generating the intelligence report.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar / Control Panel */}
      <aside className="w-full md:w-80 bg-[#0a0a0a] border-r border-[#222] p-6 flex flex-col h-auto md:h-screen sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-[#111] border border-[#333] flex items-center justify-center">
            <Terminal className="w-5 h-5 text-[#00FF66]" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest text-[#00FF66] uppercase glow-text">Ultra God Mode</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Indian Market Intel</p>
          </div>
        </div>

        <div className="space-y-6 flex-grow">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400 uppercase tracking-wider">Investment Capital (₹)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IndianRupee className="h-4 w-4 text-gray-500" />
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#111] border border-[#333] rounded-md py-3 pl-10 pr-4 text-white font-mono focus:outline-none focus:border-[#00FF66] focus:ring-1 focus:ring-[#00FF66] transition-colors"
                placeholder="1000000"
              />
            </div>
            <p className="text-[10px] text-gray-500 font-mono">
              Formatted: ₹{Number(amount || 0).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={generateReport}
              disabled={isLoading}
              className="w-full relative group overflow-hidden rounded-md bg-[#111] border border-[#00FF66] text-[#00FF66] font-mono uppercase tracking-widest text-xs py-4 transition-all hover:bg-[#00FF66] hover:text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#111] disabled:hover:text-[#00FF66]"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  Run Analysis
                </span>
              )}
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-[#222]">
            <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-4">Active Modules</h3>
            <ul className="space-y-3">
              {[
                { icon: Globe, label: "Macro & Geopolitics", active: true },
                { icon: Activity, label: "Technical Analysis", active: true },
                { icon: PieChart, label: "Fundamental Screening", active: true },
                { icon: ShieldAlert, label: "Risk Assessment", active: true }
              ].map((module, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs font-mono text-gray-400">
                  <module.icon className={`w-4 h-4 ${module.active ? 'text-[#00FF66]' : 'text-gray-600'}`} />
                  {module.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-6 text-[10px] text-gray-600 font-mono text-center">
          Powered by Gemini 3.1 Pro<br/>
          Search Grounding Enabled
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          {!isLoading && !report && !error && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto"
            >
              <div className="w-24 h-24 rounded-full border border-[#333] flex items-center justify-center mb-6 bg-[#0a0a0a]">
                <TrendingUp className="w-10 h-10 text-gray-600" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">System Ready</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Enter your investment capital and initialize the analysis to generate a comprehensive, multi-layered intelligence report on the Indian financial markets.
              </p>
            </motion.div>
          )}

          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center max-w-xl mx-auto w-full"
            >
              <div className="relative w-32 h-32 mb-12">
                <div className="absolute inset-0 border-t-2 border-[#00FF66] rounded-full animate-spin" style={{ animationDuration: '3s' }}></div>
                <div className="absolute inset-2 border-r-2 border-[#00FF66] rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}></div>
                <div className="absolute inset-4 border-b-2 border-[#00FF66] rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-[#00FF66] animate-pulse" />
                </div>
              </div>
              
              <div className="w-full bg-[#111] border border-[#333] rounded-lg p-6 font-mono text-sm">
                <div className="flex justify-between text-[#00FF66] mb-4 text-xs">
                  <span>SYSTEM.EXECUTE</span>
                  <span>{Math.round((loadingLayer / (LAYERS.length - 1)) * 100)}%</span>
                </div>
                <div className="space-y-2">
                  {LAYERS.map((layer, idx) => (
                    <div 
                      key={idx} 
                      className={`transition-all duration-300 ${
                        idx === loadingLayer 
                          ? 'text-white opacity-100' 
                          : idx < loadingLayer 
                            ? 'text-gray-600 opacity-50' 
                            : 'hidden'
                      }`}
                    >
                      {idx === loadingLayer ? '> ' : '✓ '}{layer}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-950/30 border border-red-900/50 rounded-lg p-6 max-w-2xl mx-auto text-center"
            >
              <ShieldAlert className="w-10 h-10 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-red-400 mb-2">Analysis Failed</h3>
              <p className="text-red-300/80 text-sm">{error}</p>
            </motion.div>
          )}

          {report && !isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
              ref={reportRef}
            >
              <div className="mb-8 pb-8 border-b border-[#222] flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF66]/10 border border-[#00FF66]/20 text-[#00FF66] text-xs font-mono mb-4">
                    <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse"></span>
                    LIVE INTELLIGENCE
                  </div>
                  <h2 className="text-3xl font-bold text-white tracking-tight">Strategic Allocation Report</h2>
                  <p className="text-gray-400 mt-2 font-mono text-sm">Capital: ₹{Number(amount).toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right font-mono text-xs text-gray-500">
                  Generated: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
                </div>
              </div>

              {sentiment && (
                <SentimentGauge 
                  score={sentiment.score} 
                  label={sentiment.label} 
                  reason={sentiment.reason} 
                />
              )}

              <div className="markdown-body bg-[#0a0a0a] rounded-xl">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {report}
                </ReactMarkdown>
              </div>

              {groundingChunks.length > 0 && (
                <div className="mt-12 pt-8 border-t border-[#222]">
                  <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Live Data Sources
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {groundingChunks.map((chunk, idx) => {
                      if (chunk.web?.uri) {
                        return (
                          <a 
                            key={idx} 
                            href={chunk.web.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block p-4 rounded-lg bg-[#111] border border-[#222] hover:border-[#333] transition-colors"
                          >
                            <div className="text-sm text-blue-400 truncate mb-1">{chunk.web.title || chunk.web.uri}</div>
                            <div className="text-xs text-gray-500 truncate">{chunk.web.uri}</div>
                          </a>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
