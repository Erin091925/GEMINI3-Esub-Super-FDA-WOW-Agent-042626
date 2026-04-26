import React, { useState, useEffect } from 'react';
import { 
  Search, FileText, Image as ImageIcon, Globe, BarChart3, 
  Settings, Moon, Sun, Languages, Send, Upload, Plus,
  Sparkles, BookOpen, PenTool, Zap, CheckCircle2, AlertCircle,
  ChevronRight, Download, Share2, Trash2, Edit3, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FLOWER_STYLES, AppState, Language, Theme } from './types';
import { Jackslot } from './components/Jackslot';
import { Infographic } from './components/Infographic';
import { generateContent, generateWithSearch } from './services/geminiService';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [state, setState] = useState<AppState>({
    language: 'zh-TW',
    theme: 'light',
    currentStyle: 'cherry',
    model: 'gemini-3-flash-preview',
    customPrompt: '',
  });

  const [activeTab, setActiveTab] = useState('input');
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<{
    summary?: string;
    prompt?: string;
    infographicsData?: any[];
    skillMd?: string;
    useCases?: string;
  }>({});

  const currentFlower = FLOWER_STYLES.find(s => s.id === state.currentStyle) || FLOWER_STYLES[0];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const handleProcess = async () => {
    if (!inputText) return;
    setIsProcessing(true);
    setActiveTab('results');

    try {
      // 1. Web Search & Summary (2000-3000 words)
      const summaryPrompt = `Create a comprehensive summary in ${state.language === 'zh-TW' ? 'Traditional Chinese' : 'English'} about the following information. Use web research to expand on technical details, regulatory context, and market trends. The summary must be between 2000 to 3000 words in Markdown format.
      
      Information: ${inputText}`;
      
      const summary = await generateWithSearch(summaryPrompt, state.model);
      setResults(prev => ({ ...prev, summary }));

      // 2. Comprehensive Prompt (1000-2000 words)
      const promptForInfographics = `Based on the summary above, create a comprehensive prompt in Markdown (1000-2000 words) that will be used to generate 5 high-impact infographics. The prompt should detail the data points, visual metaphors, and structural requirements for each infographic.
      
      Summary Context: ${summary.substring(0, 1000)}...`;
      
      const promptResult = await generateContent(promptForInfographics, state.model);
      setResults(prev => ({ ...prev, prompt: promptResult }));

      // 3. Infographics Data Generation
      const dataPrompt = `Generate JSON data for 5 infographics based on the following context. Return ONLY a JSON array of 5 objects, each with 'type' (bar, pie, line, area), 'title', and 'data' (array of {name, value}).
      
      Context: ${summary.substring(0, 500)}`;
      
      const dataResult = await generateContent(dataPrompt, state.model);
      try {
        const parsedData = JSON.parse(dataResult.replace(/```json|```/g, ''));
        setResults(prev => ({ ...prev, infographicsData: parsedData }));
      } catch (e) {
        console.error("Failed to parse infographics data", e);
      }

      // 4. Skill.md Creation
      const skillPrompt = `Create a skill.md file in Markdown that defines a "Skill Creator Skill". This skill should be used to create 5 similar high-quality infographics by code. Include 3 additional "WOW" features in the skill definition.
      
      Context: ${summary.substring(0, 500)}`;
      
      const skillMd = await generateContent(skillPrompt, state.model);
      setResults(prev => ({ ...prev, skillMd }));

      // 5. Use Cases
      const useCasePrompt = `Create 3 comprehensive use cases for the skill.md created above and show the expected results for each.
      
      Skill: ${skillMd}`;
      
      const useCases = await generateContent(useCasePrompt, state.model);
      setResults(prev => ({ ...prev, useCases }));

    } catch (error) {
      console.error("Processing Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleTheme = () => setState(s => ({ ...s, theme: s.theme === 'light' ? 'dark' : 'light' }));
  const toggleLang = () => setState(s => ({ ...s, language: s.language === 'en' ? 'zh-TW' : 'en' }));

  const [skillDoc, setSkillDoc] = useState('');
  const [skillMdInput, setSkillMdInput] = useState('');
  const [skillResult, setSkillResult] = useState('');

  const handleImproveSkill = async () => {
    if (!skillDoc || !skillMdInput) return;
    setIsProcessing(true);
    try {
      const improvePrompt = `You are a Skill Creator Skill. Improve the following skill.md by adding 3 additional WOW features. Then, execute the improved skill on the provided document.
      
      Original Skill: ${skillMdInput}
      Document: ${skillDoc}`;
      
      const result = await generateContent(improvePrompt, state.model);
      setSkillResult(result);
    } catch (error) {
      console.error("Skill Improvement Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div 
      className={cn(
        "min-h-screen transition-colors duration-500",
        state.theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'
      )}
      style={{ 
        fontFamily: currentFlower.font,
        backgroundColor: state.theme === 'light' ? currentFlower.background : undefined 
      }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 h-[70px] bg-[var(--card)] border-b-2 border-[var(--border)] px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-[var(--accent)]">
            WOW <span className="text-[var(--text)]">AGENT</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[var(--sidebar)] px-4 py-1.5 rounded-full border border-[var(--border)]">
            <span className="text-[10px] font-black uppercase opacity-60">Theme</span>
            <button 
              onClick={toggleTheme}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-bold transition-all",
                state.theme === 'dark' ? "bg-[var(--accent)] text-white" : "bg-[var(--card)] border border-[var(--border)]"
              )}
            >
              Dark
            </button>
            <button 
              onClick={toggleTheme}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-bold transition-all",
                state.theme === 'light' ? "bg-[var(--accent)] text-white" : "bg-[var(--card)] border border-[var(--border)]"
              )}
            >
              Light
            </button>
          </div>

          <div className="h-6 w-px bg-[var(--border)]" />

          <div className="flex items-center gap-2 bg-[var(--sidebar)] px-4 py-1.5 rounded-full border border-[var(--border)]">
            <button 
              onClick={toggleLang}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-bold transition-all",
                state.language === 'zh-TW' ? "bg-[var(--accent)] text-white" : "bg-[var(--card)] border border-[var(--border)]"
              )}
            >
              繁體中文
            </button>
            <button 
              onClick={toggleLang}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-bold transition-all",
                state.language === 'en' ? "bg-[var(--accent)] text-white" : "bg-[var(--card)] border border-[var(--border)]"
              )}
            >
              English
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[280px_1fr] overflow-hidden">
        {/* Sidebar / Controls */}
        <aside className="bg-[var(--sidebar)] p-5 border-r border-[var(--border)] overflow-y-auto space-y-6">
          <Jackslot 
            currentStyleId={state.currentStyle} 
            onStyleSelect={(id) => setState(s => ({ ...s, currentStyle: id }))} 
          />

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase opacity-70">Input Document / Text</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={state.language === 'en' ? "Paste description here..." : "在此貼上文本或描述..."}
                className="w-full h-32 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm resize-none outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>

            <div className="border-2 border-dashed border-[var(--border)] rounded-lg h-16 flex items-center justify-center text-xs font-bold text-[var(--accent)] bg-[var(--card)] cursor-pointer hover:bg-[var(--sidebar)] transition-colors">
              Drag Image or PDF here
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase opacity-70">System Model</label>
              <select 
                value={state.model}
                onChange={(e) => setState(s => ({ ...s, model: e.target.value }))}
                className="w-full p-2.5 rounded-lg bg-[var(--card)] border-l-4 border-l-[var(--accent)] border-y border-r border-[var(--border)] text-sm outline-none"
              >
                <option value="gemini-3-flash-preview">gemini-2.5-flash (Default)</option>
                <option value="gemini-3.1-pro-preview">gemini-3.1-pro</option>
                <option value="gemini-3.1-flash-lite-preview">gemini-3.1-flash-lite</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase opacity-70">Custom Prompt</label>
              <textarea 
                value={state.customPrompt}
                onChange={(e) => setState(s => ({ ...s, customPrompt: e.target.value }))}
                placeholder={state.language === 'en' ? 'Add specific instructions...' : '添加特定指令...'}
                className="w-full h-20 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm resize-none outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>

            <button
              onClick={handleProcess}
              disabled={isProcessing || !inputText}
              className="w-full py-3.5 bg-[var(--accent)] text-white rounded-lg font-bold text-sm shadow-[0_4px_15px_rgba(255,77,109,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-wider"
            >
              {isProcessing ? 'Processing...' : 'Generate WOW Results'}
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <section className="p-6 bg-[var(--bg)] flex flex-col gap-5 overflow-hidden">
          {/* Tabs */}
          <div className="flex gap-2 border-bottom border-[var(--border)] pb-2.5">
            {['input', 'results', 'skill-creator'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 text-[13px] font-bold transition-all relative",
                  activeTab === tab ? "text-[var(--accent)] border-b-2 border-[var(--accent)]" : "text-gray-400"
                )}
              >
                {tab === 'input' ? 'Input' : tab === 'results' ? 'Results' : 'Skill Creator'}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-6 relative">
            <AnimatePresence mode="wait">
            {activeTab === 'input' && (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="relative group">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={state.language === 'en' ? "Paste description or regulatory document here..." : "在此粘貼描述或監管文件..."}
                    className="w-full h-64 p-8 rounded-3xl bg-white dark:bg-gray-800 border-2 border-dashed border-black/10 dark:border-white/10 focus:border-indigo-500 transition-all text-lg shadow-inner resize-none"
                  />
                  <div className="absolute bottom-6 right-6 flex gap-3">
                    <button className="p-3 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 transition-colors">
                      <ImageIcon className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 transition-colors">
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleProcess}
                  disabled={isProcessing || !inputText}
                  className="w-full py-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-black text-xl shadow-2xl hover:shadow-indigo-500/50 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-4"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      {state.language === 'en' ? 'PROCESSING INTELLIGENCE...' : '正在處理智能分析...'}
                    </>
                  ) : (
                    <>
                      <Zap className="w-6 h-6" />
                      {state.language === 'en' ? 'EXECUTE AGENTIC FLOW' : '執行代理流程'}
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {activeTab === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-12 pb-10"
              >
                {/* Hero Section for Results */}
                <div className="text-center space-y-3">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-1"
                    style={{ backgroundColor: 'var(--secondary)', color: 'var(--accent)' }}
                  >
                    Intelligence Report Generated
                  </motion.div>
                  <h2 className="text-4xl font-black tracking-tighter text-[var(--text)]">
                    Analysis <span className="text-[var(--accent)]">Complete</span>
                  </h2>
                </div>

                {/* Summary Section */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black flex items-center gap-3 text-[var(--text)]">
                      <BookOpen className="w-6 h-6 text-[var(--accent)]" />
                      {state.language === 'en' ? 'Comprehensive Summary' : '綜合摘要'}
                    </h2>
                    <div className="flex gap-2">
                      <button className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shadow-sm hover:shadow-md transition-all"><Download className="w-4 h-4" /></button>
                      <button className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shadow-sm hover:shadow-md transition-all"><Share2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="prose dark:prose-invert max-w-none leading-relaxed">
                    {results.summary ? (
                      <ReactMarkdown>{results.summary}</ReactMarkdown>
                    ) : (
                      <div className="flex flex-col items-center py-12 opacity-30">
                        <RefreshCw className="w-12 h-12 animate-spin mb-4" />
                        <p className="text-lg font-bold">Synthesizing Web Intelligence...</p>
                      </div>
                    )}
                  </div>
                </section>

                {/* Infographics Section */}
                <section className="space-y-6">
                  <h2 className="text-2xl font-black flex items-center gap-3 text-[var(--text)]">
                    <BarChart3 className="w-6 h-6 text-[var(--accent)]" />
                    {state.language === 'en' ? 'Visual Intelligence' : '視覺化智能'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {results.infographicsData?.map((chart, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 border border-[var(--border)] rounded-xl bg-[#fafafa] dark:bg-black/20"
                      >
                        <Infographic 
                          type={chart.type}
                          title={chart.title}
                          data={chart.data}
                          colors={['var(--primary)', 'var(--secondary)', 'var(--accent)']}
                        />
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Skill & Use Cases */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <section className="space-y-4">
                    <h3 className="text-lg font-black flex items-center gap-2 text-[var(--text)]">
                      <PenTool className="w-5 h-5 text-[var(--accent)]" />
                      Skill.md
                    </h3>
                    <div className="p-6 rounded-xl bg-[var(--sidebar)] border border-[var(--border)] font-mono text-xs h-80 overflow-auto">
                      <ReactMarkdown>{results.skillMd || ''}</ReactMarkdown>
                    </div>
                  </section>
                  <section className="space-y-4">
                    <h3 className="text-lg font-black flex items-center gap-2 text-[var(--text)]">
                      <CheckCircle2 className="w-5 h-5 text-[var(--accent)]" />
                      Use Cases
                    </h3>
                    <div className="p-6 rounded-xl bg-[var(--sidebar)] border border-[var(--border)] text-xs h-80 overflow-auto prose dark:prose-invert">
                      <ReactMarkdown>{results.useCases || ''}</ReactMarkdown>
                    </div>
                  </section>
                </div>

                <div className="absolute bottom-6 right-6 bg-[var(--accent)] text-white px-5 py-2 rounded-full text-[11px] font-bold shadow-lg">
                  Word Count: {results.summary?.split(' ').length || 0} | Infographics: {results.infographicsData?.length || 0} Ready
                </div>
              </motion.div>
            )}

            {activeTab === 'skill-creator' && (
              <motion.div
                key="skill-creator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                <div className="p-8 rounded-2xl bg-[var(--accent)] text-white shadow-xl relative overflow-hidden">
                  <div className="relative z-10 space-y-2">
                    <h2 className="text-2xl font-black">Skill Creator Workbench</h2>
                    <p className="opacity-80 text-sm max-w-xl">
                      Improve skill.md with 3 additional WOW features and execute on your document.
                    </p>
                  </div>
                  <Sparkles className="absolute top-[-20px] right-[-20px] w-48 h-48 opacity-10 rotate-12" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase opacity-70">PASTE DOCUMENT</label>
                    <textarea 
                      value={skillDoc}
                      onChange={(e) => setSkillDoc(e.target.value)}
                      className="w-full h-40 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm resize-none outline-none focus:border-[var(--accent)]" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase opacity-70">PASTE SKILL.MD</label>
                    <textarea 
                      value={skillMdInput}
                      onChange={(e) => setSkillMdInput(e.target.value)}
                      className="w-full h-40 p-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm resize-none outline-none focus:border-[var(--accent)]" 
                    />
                  </div>
                </div>

                <button 
                  onClick={handleImproveSkill}
                  disabled={isProcessing || !skillDoc || !skillMdInput}
                  className="w-full py-3.5 rounded-lg bg-[var(--accent)] text-white font-bold text-sm shadow-lg hover:scale-[1.01] transition-transform disabled:opacity-50 uppercase tracking-wider"
                >
                  {isProcessing ? 'Improving...' : 'Improve & Execute Skill'}
                </button>

                {skillResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-xl bg-[var(--sidebar)] border border-[var(--border)] prose dark:prose-invert max-w-none text-sm"
                  >
                    <ReactMarkdown>{skillResult}</ReactMarkdown>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-black/5 dark:border-white/5 p-12 text-center opacity-40 text-sm">
        <p>© 2024 Agentic Intelligence System • Powered by Gemini 3 Flash</p>
      </footer>
    </div>
  );
}
