import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { Download, Settings, Type, Palette, Code, Image as ImageIcon } from 'lucide-react';
import './App.css';
import './canvas.css';

const defaultSteps = [
  { id: 1, number: "01", text: "اختر المنتجات" },
  { id: 2, number: "02", text: "حدد طريقة البيع" },
  { id: 3, number: "03", text: "اعرف جمهورك\nالمستهدف" },
  { id: 4, number: "04", text: "احسب ميزانية\nمشروعك" },
  { id: 5, number: "05", text: "ضع أسعارك" },
  { id: 6, number: "06", text: "فكر في الاسم\nوالشعار" },
  { id: 7, number: "07", text: "أنشئ متجرك\nالإلكتروني" },
  { id: 8, number: "08", text: "سجّل مشروعك" },
  { id: 9, number: "09", text: "طوّر خطة\nللتسويق" },
];

const themes = [
  {
    id: 'forest',
    name: "الغابة الملكية",
    bg: "#0d3b36",
    gradient: "radial-gradient(circle at center, #0d3b36 0%, #051a18 100%)",
    text: "#ffffff",
    accent: "#00b49d",
    path: "#1a4d46"
  },
  {
    id: 'ocean',
    name: "المحيط العميق",
    bg: "#0f172a",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    text: "#f8fafc",
    accent: "#38bdf8",
    path: "#334155"
  },
  {
    id: 'gold',
    name: "الفخامة الذهبية",
    bg: "#000000",
    gradient: "radial-gradient(circle at top right, #1a1a1a 0%, #000000 100%)",
    text: "#ffffff",
    accent: "#fbbf24",
    path: "#262626"
  },
  {
    id: 'violet',
    name: "البنفسج الليلي",
    bg: "#2e1065",
    gradient: "linear-gradient(to bottom, #2e1065, #1e1b4b)",
    text: "#f5f3ff",
    accent: "#c084fc",
    path: "#4c1d95"
  },
  {
    id: 'slate',
    name: "الرمادي الاحترافي",
    bg: "#18181b",
    gradient: "radial-gradient(circle at 20% 20%, #27272a 0%, #09090b 100%)",
    text: "#fafafa",
    accent: "#a1a1aa",
    path: "#3f3f46"
  }
];

const logoOptions = [
  "/logos/logo-1.png",
  "/logos/logo-2.png",
  "/logos/logo-3.png",
  "/logos/logo-4.png",
];

export default function App() {
  const [activeTab, setActiveTab] = useState('content');
  const [title, setTitle] = useState("كيف تبيع الذهب\nأو الاكسسوارات أونلاين؟");
  const [logoUrl, setLogoUrl] = useState(logoOptions[0]);
  const [steps, setSteps] = useState(defaultSteps);
  const [currentTheme, setCurrentTheme] = useState(themes[0]);
  const [customCss, setCustomCss] = useState("");
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleStepChange = (index: number, field: 'number' | 'text', value: string) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setSteps(newSteps);
  };

  const handleExport = async () => {
    if (!canvasRef.current) return;
    try {
      const dataUrl = await toPng(canvasRef.current, { cacheBust: true, quality: 1, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = 'al-investor-infographic.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image', err);
      alert('حدث خطأ أثناء تصدير الصورة');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Platform Header */}
      <header className="app-main-header">
        <div className="header-title-right">منصة الاستثمار الاقتصادية</div>
        <a href="https://al-investor.com" target="_blank" rel="noopener noreferrer" className="header-link-left">al-investor.com</a>
      </header>

      <div className="app-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2 className="sidebar-title">
              <Settings className="w-5 h-5 text-teal-600" />
              منصة التصميم
            </h2>
            <button onClick={handleExport} className="btn-export">
              <Download className="w-4 h-4" />
              تصدير
            </button>
          </div>

          <div className="tabs-container">
            <button onClick={() => setActiveTab('content')} className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}>
              <Type className="w-4 h-4" /> المحتوى
            </button>
            <button onClick={() => setActiveTab('design')} className={`tab-btn ${activeTab === 'design' ? 'active' : ''}`}>
              <Palette className="w-4 h-4" /> التصميم
            </button>
            <button onClick={() => setActiveTab('css')} className={`tab-btn ${activeTab === 'css' ? 'active' : ''}`}>
              <Code className="w-4 h-4" /> CSS مخصص
            </button>
          </div>

          <div className="sidebar-content">
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div className="form-group">
                  <label className="label-main">العنوان الرئيسي</label>
                  <textarea 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)}
                    className="textarea-main"
                    rows={2}
                  />
                </div>
                
                <div className="form-group">
                  <label className="label-main flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> اختر الشعار
                  </label>
                  <div className="logo-grid">
                    {logoOptions.map((url, idx) => (
                      <div 
                        key={idx} 
                        className={`logo-option ${logoUrl === url ? 'active' : ''}`}
                        onClick={() => setLogoUrl(url)}
                      >
                        <img src={url} alt={`Logo ${idx + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="form-group">
                  <h3 className="label-main mb-4 pb-2 border-b">الخطوات (9 خطوات)</h3>
                  <div className="steps-list">
                    {steps.map((step, index) => (
                      <div key={step.id} className="step-item">
                        <div className="step-badge">{index + 1}</div>
                        <div className="step-inputs">
                          <div className="w-20">
                            <input 
                              type="text" 
                              value={step.number}
                              onChange={(e) => handleStepChange(index, 'number', e.target.value)}
                              className="input-text text-center"
                              dir="ltr"
                            />
                          </div>
                          <div className="flex-1">
                            <textarea 
                              value={step.text}
                              onChange={(e) => handleStepChange(index, 'text', e.target.value)}
                              className="textarea-main text-sm"
                              rows={2}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'design' && (
              <div className="space-y-6">
                <div className="form-group">
                  <label className="label-main">الثيمات الاحترافية</label>
                  <div className="themes-grid">
                    {themes.map((theme) => (
                      <div 
                        key={theme.id} 
                        className={`theme-card ${currentTheme.id === theme.id ? 'active' : ''}`}
                        onClick={() => setCurrentTheme(theme)}
                        style={{ '--theme-bg': theme.bg, '--theme-accent': theme.accent } as React.CSSProperties}
                      >
                        <div className="theme-preview"></div>
                        <span className="theme-name">{theme.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'css' && (
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <h3 className="label-main">تخصيص CSS</h3>
                  <p className="text-xs text-gray-500">أضف قواعد CSS مخصصة لتعديل التصميم.</p>
                </div>
                <textarea 
                  value={customCss}
                  onChange={(e) => setCustomCss(e.target.value)}
                  className="textarea-main flex-1 font-mono text-xs"
                  dir="ltr"
                  placeholder=".canvas-title { font-size: 80px; }"
                />
              </div>
            )}
          </div>
        </aside>
        
        {/* Main Preview */}
        <main className="preview-area">
          <div className="preview-wrapper" style={{ width: 1080 * 0.5, height: 1500 * 0.5 }}>
            <div 
              style={{ 
                transform: 'scale(0.5)', 
                transformOrigin: 'top right', 
                position: 'absolute', 
                top: 0, 
                right: 0,
                width: '1080px',
                height: '1500px'
              }}
            >
              <div 
                className="infographic-canvas" 
                ref={canvasRef}
                style={{
                  '--bg-color': currentTheme.bg,
                  '--bg-gradient': currentTheme.gradient,
                  '--text-color': currentTheme.text,
                  '--accent-color': currentTheme.accent,
                  '--path-color': currentTheme.path,
                } as React.CSSProperties}
              >
                <style>{customCss}</style>
                
                <div className="canvas-header">
                  <div className="header-right">
                    {logoUrl && <img src={logoUrl} alt="Logo" className="canvas-logo" crossOrigin="anonymous" />}
                  </div>
                  <div className="header-left">
                    {/* Placeholder for left header content if needed */}
                  </div>
                </div>

                <div className="canvas-title-container">
                  <h1 className="canvas-title">
                    {title}
                  </h1>
                </div>

                <div className="canvas-steps-area">
                  <svg className="canvas-svg-path" viewBox="0 0 1080 850">
                    <path d="
                      M 1000 40
                      L 162 40
                      C 20 40, 20 360, 162 360
                      L 918 360
                      C 1060 360, 1060 680, 918 680
                      L 50 680
                    " fill="none" stroke="var(--path-color)" strokeWidth="6" strokeDasharray="20, 20" strokeLinecap="round" />
                    
                    {/* Path Markers/Arrows */}
                    <g transform="translate(729, 40)">
                      <circle cx="0" cy="0" r="15" fill="var(--accent-color)" />
                    </g>
                    <g transform="translate(60, 200)">
                      <circle cx="0" cy="0" r="15" fill="var(--accent-color)" />
                    </g>
                    <g transform="translate(351, 360)">
                      <circle cx="0" cy="0" r="15" fill="var(--accent-color)" />
                    </g>
                    <g transform="translate(1020, 520)">
                      <circle cx="0" cy="0" r="15" fill="var(--accent-color)" />
                    </g>
                    <g transform="translate(729, 680)">
                      <circle cx="0" cy="0" r="15" fill="var(--accent-color)" />
                    </g>
                  </svg>

                  {steps.map((step, index) => {
                    let posClass = `step-pos-${index + 1}`;
                    return (
                      <div key={step.id} className={`canvas-step ${posClass}`}>
                        <div className="canvas-step-number">{step.number}</div>
                        <div className="canvas-step-text">{step.text}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="canvas-footer">
                  <div className="canvas-footer-right">منصة المستثمر الاقتصادية</div>
                  <div className="canvas-footer-left">al-investor.com</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <footer className="app-main-footer">
        <div className="footer-text-right">منصة المستثمر الاقتصادية</div>
        <a href="https://al-investor.com" target="_blank" rel="noopener noreferrer" className="footer-link-left">al-investor.com</a>
      </footer>
    </div>
  );
}
