
import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  PenTool, 
  Target, 
  Zap, 
  ChevronDown, 
  Loader2, 
  ExternalLink,
  X
} from 'lucide-react';
import { generateContent, generateSEOTitles } from './services/gemini';
import { ContentType, ToneType, GenerationResult } from './types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-slate-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-8 overflow-y-auto prose prose-slate max-w-none">
          {children}
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<ContentType>('Blog');
  const [tone, setTone] = useState<ToneType>('Professional');
  const [keywords, setKeywords] = useState('');
  
  const [contentLoading, setContentLoading] = useState(false);
  const [titlesLoading, setTitlesLoading] = useState(false);
  
  const [contentResult, setContentResult] = useState<GenerationResult | null>(null);
  const [titlesResult, setTitlesResult] = useState<GenerationResult | null>(null);

  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const contentRef = useRef<HTMLDivElement>(null);
  const titlesRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerateContent = async () => {
    if (!topic) return;
    setContentLoading(true);
    try {
      const result = await generateContent(topic, contentType, tone);
      setContentResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setContentLoading(false);
    }
  };

  const handleGenerateTitles = async () => {
    if (!keywords) return;
    setTitlesLoading(true);
    try {
      const result = await generateSEOTitles(keywords);
      setTitlesResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setTitlesLoading(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-purple-100 flex flex-col">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-20 flex items-center px-6 md:px-20 justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-gradient-accent rounded-xl flex items-center justify-center text-white">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">AI Writer</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-medium text-slate-900 hover:text-purple-600 transition-colors"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection(contentRef)}
            className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors"
          >
            Content Writer
          </button>
          <button 
            onClick={() => scrollToSection(titlesRef)}
            className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors"
          >
            SEO Title Generator
          </button>
          <a 
            href="https://contentwritertool.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors"
          >
            Blog
          </a>
        </div>

        <div className="w-32 hidden md:block"></div>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="hero-wash relative overflow-hidden py-24 px-6 md:px-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-100 mb-8">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">Powered by Google Gemini AI</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                Write High-Quality <br />
                Content in <span className="text-gradient-accent">Seconds</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-xl">
                Generate blogs and SEO-optimized titles using AI powered by Google Gemini. Elevate your content strategy with ease.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button 
                  onClick={() => scrollToSection(contentRef)}
                  className="bg-gradient-accent text-white px-8 py-4 rounded-xl font-bold text-base hover:opacity-90 transition-all shadow-xl shadow-purple-200"
                >
                  Start Writing
                </button>
                <button 
                  onClick={() => scrollToSection(titlesRef)}
                  className="bg-white border-2 border-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-base hover:border-purple-200 hover:bg-slate-50 transition-all"
                >
                  Generate SEO Titles
                </button>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-purple-100 relative z-10">
                <div className="bg-slate-50 rounded-2xl p-12 flex items-center justify-center">
                  <PenTool className="w-32 h-32 text-purple-500" />
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center text-white shadow-xl rotate-12 z-20">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-200/20 blur-3xl -z-10 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="py-24 px-6 md:px-20 bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-24">
            
            {/* Content Writer Tool */}
            <div 
              id="content-writer" 
              ref={contentRef} 
              className="scroll-mt-24 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
            >
              <div className="bg-white border-b border-slate-100 p-8">
                <div className="flex items-center gap-3 mb-2">
                  <PenTool className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-slate-900">AI Content Writer</h2>
                </div>
                <p className="text-slate-500 text-sm">Generate high-quality content tailored to your needs using AI</p>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-3 uppercase tracking-tight">Topic or Instructions</label>
                  <textarea 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter topic or instructions... (e.g. 'Write about the benefits of remote work')"
                    className="w-full min-h-[160px] bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all resize-none placeholder:text-slate-400"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-3 uppercase tracking-tight">Content Type</label>
                    <div className="relative">
                      <select 
                        value={contentType}
                        onChange={(e) => setContentType(e.target.value as ContentType)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all appearance-none cursor-pointer"
                      >
                        <option>Blog</option>
                        <option>Social Media</option>
                        <option>Email</option>
                        <option>Ad Copy</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-3 uppercase tracking-tight">Tone</label>
                    <div className="relative">
                      <select 
                        value={tone}
                        onChange={(e) => setTone(e.target.value as ToneType)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all appearance-none cursor-pointer"
                      >
                        <option>Professional</option>
                        <option>Friendly</option>
                        <option>Creative</option>
                        <option>Formal</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleGenerateContent}
                  disabled={contentLoading || !topic}
                  className="w-full bg-gradient-accent text-white py-4 rounded-xl font-bold text-base hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-purple-200/50"
                >
                  {contentLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Content'}
                </button>

                {contentResult && (
                  <div className="mt-8 p-8 bg-slate-50 rounded-2xl border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Output Result:</h3>
                    <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {contentResult.text}
                    </div>
                    {contentResult.sources && contentResult.sources.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-slate-200">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Sources & References</p>
                        <div className="flex flex-wrap gap-2">
                          {contentResult.sources.map((s, idx) => (
                            <a key={idx} href={s.uri} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-purple-600 hover:underline bg-white px-2 py-1 rounded border border-purple-100">
                              {s.title} <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* SEO Generator Tool */}
            <div 
              id="seo-generator" 
              ref={titlesRef} 
              className="scroll-mt-24 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
            >
              <div className="bg-white border-b border-slate-100 p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-slate-900">SEO-Friendly Blog Title Generator</h2>
                </div>
                <p className="text-slate-500 text-sm">Create compelling, SEO-optimized blog titles that drive traffic</p>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-3 uppercase tracking-tight">Keywords</label>
                  <input 
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="Enter keywords (e.g. digital marketing tips)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all placeholder:text-slate-400"
                  />
                </div>

                <button 
                  onClick={handleGenerateTitles}
                  disabled={titlesLoading || !keywords}
                  className="w-full bg-gradient-accent text-white py-4 rounded-xl font-bold text-base hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-purple-200/50"
                >
                  {titlesLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Titles'}
                </button>

                {titlesResult && (
                  <div className="mt-8 p-8 bg-slate-50 rounded-2xl border border-slate-200">
                    <h3 className="font-bold text-slate-900 mb-4">Suggested SEO Titles:</h3>
                    <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {titlesResult.text}
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6 md:px-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Why Choose Our AI Writer?</h2>
              <p className="text-slate-500 text-lg">Powerful features designed to help you create amazing content effortlessly</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Powered by Google Gemini',
                  desc: 'Leverage cutting-edge AI technology from Google to generate high-quality, human-like content instantly.',
                  icon: <Sparkles className="w-8 h-8 text-purple-600" />,
                  bg: 'bg-purple-50'
                },
                {
                  title: 'SEO-Optimized Results',
                  desc: 'All generated content and titles are optimized for search engines to help you rank higher and drive more traffic.',
                  icon: <Target className="w-8 h-8 text-pink-600" />,
                  bg: 'bg-pink-50'
                },
                {
                  title: 'Fast & Free to Use',
                  desc: 'Generate unlimited content and SEO titles in seconds. No registration required, completely free to use.',
                  icon: <Zap className="w-8 h-8 text-indigo-600" />,
                  bg: 'bg-indigo-50'
                }
              ].map((f, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-lg shadow-slate-100/50 hover:shadow-xl transition-all text-center">
                  <div className={`${f.bg} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8`}>
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{f.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Modals */}
      <Modal 
        isOpen={activeModal === 'privacy'} 
        onClose={() => setActiveModal(null)}
        title="Privacy Policy"
      >
        <h3>1. Data Collection</h3>
        <p>AI Writer collects the text prompts you provide to generate content. This information is processed in real-time to provide the service.</p>
        
        <h3>2. Use of Google Gemini API</h3>
        <p>We use the Google Gemini API to process your requests. When you enter a prompt, it is sent to Google's servers. Please review Google's Privacy Policy regarding how they handle data processed through their AI models.</p>
        
        <h3>3. Data Retention</h3>
        <p>This application does not permanently store your prompts or the generated results on our servers. All data exists only within your current browser session.</p>
        
        <h3>4. Security</h3>
        <p>We implement standard security measures to protect your data during transmission. However, no method of transmission over the internet is 100% secure.</p>
        
        <h3>5. Your Rights</h3>
        <p>You have the right to stop using the service at any time. Since we do not store personal data, there is no data to delete upon request.</p>
      </Modal>

      <Modal 
        isOpen={activeModal === 'terms'} 
        onClose={() => setActiveModal(null)}
        title="Terms of Service"
      >
        <h3>1. Acceptance of Terms</h3>
        <p>By using AI Writer, you agree to these terms. If you do not agree, please do not use the service.</p>
        
        <h3>2. Use of Service</h3>
        <p>You agree to use AI Writer only for lawful purposes. You are prohibited from generating content that is illegal, harmful, threatening, abusive, or otherwise objectionable.</p>
        
        <h3>3. AI Disclaimer</h3>
        <p>AI Writer uses artificial intelligence (Google Gemini) to generate content. AI-generated content may contain factual inaccuracies or hallucinations. Always verify the information produced by the service before using it for professional or public purposes.</p>
        
        <h3>4. Ownership of Content</h3>
        <p>You retain ownership of the prompts you provide and the results generated by the service, subject to your compliance with these terms and applicable laws.</p>
        
        <h3>5. Limitation of Liability</h3>
        <p>AI Writer is provided "as is" without warranties. We are not liable for any damages resulting from the use or inability to use the service.</p>
      </Modal>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white pt-16 pb-12 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-accent rounded-xl flex items-center justify-center text-white">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">AI Writer</span>
            </div>
            
            <div className="flex gap-8">
              <button 
                onClick={() => setActiveModal('privacy')}
                className="text-sm font-medium text-slate-500 hover:text-purple-600 transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setActiveModal('terms')}
                className="text-sm font-medium text-slate-500 hover:text-purple-600 transition-colors"
              >
                Terms
              </button>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-slate-50">
            <p className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-widest">Powered by Google Gemini API</p>
            <p className="text-sm text-slate-400">© 2026 AI Writer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
