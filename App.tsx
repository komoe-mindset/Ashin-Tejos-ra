
import React, { useState } from 'react';
import { 
  BookOpen, 
  Mail, 
  Phone, 
  Facebook, 
  MessageCircle, 
  ChevronRight, 
  Award,
  BookMarked,
  MapPin,
  Calendar,
  Fingerprint,
  Library,
  FileText,
  ExternalLink,
  GraduationCap,
  Users,
  Lightbulb,
  Download,
  Sparkles
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PROFILE_DATA, UI_STRINGS } from './constants';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'all' | 'recent'>('all');
  
  const ui = UI_STRINGS[lang];

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-900 font-sans selection:bg-amber-100">
      <Navbar lang={lang} setLang={setLang} />

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden border-b border-stone-200">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#800000] -z-10 rounded-l-[100px] md:rounded-l-[200px] opacity-[0.03]"></div>
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-2 md:order-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 md:mb-8 bg-red-50 border border-red-100 text-red-900 rounded-md text-[9px] md:text-[10px] font-black tracking-[0.2em] uppercase">
                <Library size={12} className="text-red-900" aria-hidden="true" />
                {ui.academicSpiritual}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-slate-950 leading-snug mb-6 md:mb-8">
                {PROFILE_DATA.name[lang]}
              </h1>
              <p className="text-lg md:text-xl text-slate-800 mb-8 md:mb-10 leading-relaxed max-w-lg font-serif italic border-l-4 border-amber-600 pl-4 md:pl-6 mx-auto md:mx-0 text-left">
                {PROFILE_DATA.bio[lang]}
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <a href="#about" className="px-8 py-4 bg-red-950 text-white rounded-md hover:bg-red-900 transition-all shadow-xl font-bold tracking-widest text-[10px] uppercase text-center focus:ring-4 focus:ring-red-200">
                  {ui.biographyBtn}
                </a>
                <a href="#contact" className="px-8 py-4 border-2 border-amber-700/40 text-amber-950 rounded-md hover:bg-amber-50 transition-all font-bold tracking-widest text-[10px] uppercase text-center focus:ring-4 focus:ring-amber-100">
                  {ui.contactBtn}
                </a>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center pt-8 md:pt-0">
              <div className="relative group">
                <div className="absolute -inset-2 md:-inset-4 border border-amber-500/20 rounded-[30px] md:rounded-[40px] rotate-3 group-hover:rotate-0 transition-transform duration-700" aria-hidden="true"></div>
                <div className="relative w-64 h-64 sm:w-72 sm:h-80 md:w-[400px] md:h-[500px] rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl border-4 border-white bg-stone-100 hero-img-container">
                  <img 
                    src="https://lh3.googleusercontent.com/pw/AP1GczOTPiZbi1Dn7fm3IOsdmx6yYL3KrrJh4Ul238M_wViTQNOtOaL2IKzPRWv9-TQ5uJ38ZSXras4KNwqkQ4u4OTDCJvU182EOExyLstTnmPrM-g7Jpn8=w800-h1000-c" 
                    alt={`Portrait of ${PROFILE_DATA.name.en}`} 
                    className="w-full h-full object-cover object-top"
                    width="400"
                    height="500"
                    // @ts-ignore
                    fetchpriority="high"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 md:p-6 rounded-2xl shadow-2xl border border-stone-100 hidden lg:block transform hover:-translate-y-2 transition-transform">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-950 rounded-xl text-white shadow-lg">
                      <Fingerprint size={28} />
                    </div>
                    <div>
                      <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{ui.expertise}</div>
                      <div className="text-lg font-bold text-slate-900 font-serif">{ui.phdLinguistics}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section: Village Education College (VEC) */}
        <section id="vec" className="py-16 md:py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <header className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-serif text-slate-950 mb-4 tracking-tight leading-snug">Village Education College</h2>
              <p className="text-amber-800 font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase mb-6">{ui.vecFoundationLabel}</p>
              <div className="w-16 md:w-24 h-1 bg-amber-600 mx-auto" aria-hidden="true"></div>
            </header>

            <div className="grid lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {/* VEC Card 1 */}
              <div className="relative h-64 sm:h-80 lg:h-[500px] rounded-[30px] md:rounded-[40px] overflow-hidden group shadow-lg border border-stone-100">
                <img 
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600" 
                  alt="Library and Research at VEC" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width="600"
                  height="800"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/90 via-red-950/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl md:text-2xl font-serif mb-2 leading-snug">{ui.vecResearchTitle}</h3>
                  <p className="text-red-100/80 text-xs md:text-sm">{ui.vecResearchDesc}</p>
                </div>
              </div>

              {/* VEC Card 2: Motto */}
              <div className="bg-[#F8F9FA] rounded-[30px] md:rounded-[40px] p-8 md:p-12 flex flex-col items-center justify-center text-center shadow-inner border border-stone-100">
                <div className="px-3 py-1 mb-6 bg-amber-400 text-red-950 text-[9px] font-black uppercase tracking-widest rounded-full">{ui.vecMottoLabel}</div>
                <div className="space-y-6 md:space-y-10 w-full">
                  <div>
                    <h3 className="text-slate-600 font-serif text-lg md:text-xl mb-2 italic">Sikkhā Sabbalokatthāya</h3>
                    <h4 className="text-3xl md:text-4xl lg:text-5xl font-serif text-slate-950 font-bold leading-snug">{ui.vecMottoMain}</h4>
                  </div>
                  <ul className="space-y-4 text-slate-700 font-medium text-sm md:text-base">
                    <li className="flex items-center justify-center gap-3"><GraduationCap size={18} className="text-amber-600 shrink-0" /> {ui.vecVocational}</li>
                    <li className="flex items-center justify-center gap-3"><Users size={18} className="text-amber-600 shrink-0" /> {ui.vecEmpowerment}</li>
                    <li className="flex items-center justify-center gap-3"><Lightbulb size={18} className="text-amber-600 shrink-0" /> {ui.vecCommunity}</li>
                  </ul>
                  <a href="https://ivec.edu.mm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-red-950 text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-red-900 transition-colors shadow-lg touch-manipulation">
                    {ui.vecVisitBtn} <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* VEC Card 3: Campus */}
              <div className="relative h-64 sm:h-80 lg:h-[500px] rounded-[30px] md:rounded-[40px] overflow-hidden group shadow-lg border border-stone-100">
                <img 
                  src="https://lh3.googleusercontent.com/pw/AP1GczP8nZAV8IySTkGbzRukX2hBnh1JoF86b6CKCSfdQG4iVl49lzT3EowK4zPZOYkrakKQBNP8ITDwnBA2uy8iSPzvlH8Ds9cdllv_GlrNB7cU-JCE8G4=w800" 
                  alt="Venerable Dr. Ashin Tejosāra reading in a library" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width="800"
                  height="1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/90 via-amber-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl md:text-2xl font-serif mb-2 leading-snug">{ui.vecCampusTitle}</h3>
                  <p className="text-amber-100/80 text-xs md:text-sm">{ui.vecCampusDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Profile Details */}
        <section id="about" className="py-16 md:py-24 bg-stone-50 border-y border-stone-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-8 md:gap-16">
              <div className="lg:col-span-4">
                <aside className="p-8 md:p-10 bg-white rounded-[30px] md:rounded-[40px] border border-stone-100 shadow-sm md:sticky md:top-32">
                  <h2 className="text-xl md:text-2xl font-serif text-slate-950 mb-6 md:mb-8 pb-2 border-b-2 border-amber-600/30 leading-snug">{ui.aboutMe}</h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <Calendar className="text-red-950 shrink-0" size={20} />
                      <div>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Born</p>
                        <p className="text-sm font-bold font-serif">March 16, 1991</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Award className="text-red-950 shrink-0" size={20} />
                      <div>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Ordination</p>
                        <p className="text-sm font-bold font-serif">Dec 21, 2010</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <MapPin className="text-red-950 shrink-0" size={20} />
                      <div>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Base</p>
                        <p className="text-sm font-bold font-serif">{PROFILE_DATA.location[lang]}</p>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
              
              <div className="lg:col-span-8">
                <article className="prose prose-slate lg:prose-xl max-w-none">
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-950 mb-6 md:mb-8 leading-snug">Scholarly Overview</h2>
                  {PROFILE_DATA.fullBio[lang].map((paragraph, idx) => (
                    <p key={idx} className="text-slate-800 leading-relaxed mb-6 md:mb-8 text-lg md:text-xl font-serif">
                      {paragraph}
                    </p>
                  ))}
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-6 md:gap-8">
              <div className="max-w-xl text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-serif text-slate-950 mb-4 leading-snug">{ui.teachingResearch}</h2>
                <p className="text-slate-700 text-lg md:text-xl font-serif italic leading-relaxed">
                  {ui.teachingResearchDesc}
                </p>
              </div>
              <div className="flex bg-red-50 p-1.5 rounded-2xl border border-red-100 w-full sm:w-auto overflow-hidden">
                <button 
                  onClick={() => setActiveTab('all')}
                  className={`flex-1 sm:flex-none px-6 md:px-10 py-3 rounded-xl transition-all text-[10px] font-black tracking-widest uppercase ${activeTab === 'all' ? 'bg-red-950 text-white shadow-lg' : 'text-red-950/60 hover:text-red-950'}`}
                >
                  {ui.allRoles}
                </button>
                <button 
                  onClick={() => setActiveTab('recent')}
                  className={`flex-1 sm:flex-none px-6 md:px-10 py-3 rounded-xl transition-all text-[10px] font-black tracking-widest uppercase ${activeTab === 'recent' ? 'bg-red-950 text-white shadow-lg' : 'text-red-950/60 hover:text-red-950'}`}
                >
                  {ui.current}
                </button>
              </div>
            </div>

            <div className="space-y-6 md:space-y-8">
              {PROFILE_DATA.experience.filter(exp => activeTab === 'all' || exp.period.includes('Present')).map((exp, idx) => (
                <div key={idx} className="group relative flex flex-col md:flex-row items-center gap-6 md:gap-12 p-8 md:p-12 rounded-[30px] md:rounded-[50px] border border-stone-100 bg-[#FDFCF8] hover:bg-white hover:shadow-xl transition-all duration-500">
                  <div className="w-full md:w-1/4 flex flex-col items-center md:items-start">
                    <span className="text-3xl md:text-4xl font-serif text-red-950/10 mb-2">0{idx + 1}</span>
                    <span className="text-[10px] font-black text-amber-800 tracking-[0.2em] uppercase bg-amber-50 px-3 py-1.5 rounded-full">{exp.period}</span>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-serif text-slate-950 mb-3 group-hover:text-red-900 transition-colors leading-snug">{exp.role[lang]}</h3>
                    <div className="flex items-center justify-center md:justify-start gap-2 text-slate-600 mb-4">
                      <BookOpen size={18} className="text-amber-700" />
                      <span className="font-bold text-xs tracking-wide">{exp.org[lang]}</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed text-base md:text-lg font-serif italic">
                      {exp.desc[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="py-16 md:py-24 bg-[#F9F7F2] border-y border-stone-200">
          <div className="max-w-6xl mx-auto px-6">
            <header className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-serif text-slate-950 mb-4 leading-snug">{ui.publicationsTitle}</h2>
              <p className="text-slate-600 text-lg md:text-xl font-serif italic max-w-2xl mx-auto leading-relaxed">
                {ui.publicationsDesc}
              </p>
              <div className="w-16 md:w-24 h-1 bg-amber-500 mx-auto mt-6" aria-hidden="true"></div>
            </header>

            <div className="grid gap-8">
              {PROFILE_DATA.publications.map((pub, idx) => (
                <div key={idx} className="bg-white p-8 md:p-12 rounded-[40px] border border-stone-100 shadow-sm flex flex-col md:flex-row gap-8 items-start hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-red-50 text-red-900 rounded-2xl flex items-center justify-center shrink-0">
                    <FileText size={32} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-amber-50 text-amber-800 text-[10px] font-black uppercase tracking-widest rounded-full">{pub.year}</span>
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Research Paper</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-serif text-slate-950 mb-6 leading-normal group-hover:text-red-900">
                      {pub.title[lang]}
                    </h3>
                    <p className="text-slate-700 leading-relaxed mb-8 text-lg font-serif">
                      {pub.abstract[lang]}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a 
                        href={pub.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-red-950 text-white rounded-xl hover:bg-red-900 transition-all font-bold tracking-widest text-[10px] uppercase shadow-lg group"
                      >
                        {ui.readPaperBtn}
                        <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                      </a>
                      {pub.gemLink && (
                        <a 
                          href={pub.gemLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-amber-600/30 text-amber-900 rounded-xl hover:bg-amber-50 transition-all font-bold tracking-widest text-[10px] uppercase shadow-md group"
                        >
                          <Sparkles size={16} className="text-amber-600 group-hover:scale-110 transition-transform" />
                          {ui.geminiGuidedLearning}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Credentials */}
        <section id="education" className="py-16 md:py-24 bg-stone-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-serif text-slate-950 mb-6 leading-snug">{ui.academicBg}</h2>
              <div className="w-16 md:w-24 h-1 bg-amber-600 mx-auto" aria-hidden="true"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROFILE_DATA.education.map((edu, idx) => (
                <div key={idx} className="bg-white p-8 md:p-10 rounded-[32px] border border-stone-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-stone-50 text-red-950 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-red-950 group-hover:text-white transition-colors shadow-sm">
                    <Award size={28} />
                  </div>
                  <span className="text-amber-700 font-bold text-lg md:text-xl mb-3 block">{edu.year}</span>
                  <h3 className="text-xl md:text-2xl font-serif text-slate-950 mb-4 leading-snug">{edu.degree[lang]}</h3>
                  <p className="text-slate-600 text-sm font-medium leading-relaxed">{edu.school[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-16 md:py-24 bg-[#F9F7F2]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-24">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-950 mb-6 leading-snug">{ui.getInTouch}</h2>
                <p className="text-slate-800 mb-12 text-lg md:text-xl leading-relaxed font-serif italic">
                  {ui.contactDesc}
                </p>

                <div className="space-y-8 md:space-y-12">
                  <div className="flex gap-6 md:gap-8 items-start">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-white shadow-md text-red-950 rounded-xl flex items-center justify-center shrink-0 border border-stone-100">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-500 uppercase tracking-widest text-[9px] mb-2">Email</h4>
                      {PROFILE_DATA.contact.email.map(email => (
                        <a key={email} href={`mailto:${email}`} className="text-xl md:text-2xl font-serif text-slate-900 block hover:text-red-900 transition-colors break-all leading-snug">{email}</a>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-6 md:gap-8 items-start">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-white shadow-md text-red-950 rounded-xl flex items-center justify-center shrink-0 border border-stone-100">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-500 uppercase tracking-widest text-[9px] mb-2">Phone</h4>
                      {PROFILE_DATA.contact.phone.map(phone => (
                        <p key={phone} className="text-xl md:text-2xl font-serif text-slate-900 leading-snug">{phone}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 md:p-14 rounded-[40px] md:rounded-[64px] shadow-xl border border-stone-100">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-6">
                    <div className="border-b border-stone-100 pb-2">
                      <label htmlFor="name" className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{ui.formName}</label>
                      <input id="name" type="text" className="w-full bg-transparent text-lg md:text-xl font-serif outline-none" placeholder="Enter name" />
                    </div>
                    <div className="border-b border-stone-100 pb-2">
                      <label htmlFor="email" className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{ui.formEmail}</label>
                      <input id="email" type="email" className="w-full bg-transparent text-lg md:text-xl font-serif outline-none" placeholder="Enter email" />
                    </div>
                    <div className="pt-2">
                      <label htmlFor="msg" className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">{ui.formMsg}</label>
                      <textarea id="msg" rows={3} className="w-full bg-stone-50 rounded-2xl p-4 font-serif text-base outline-none focus:ring-2 focus:ring-amber-500/20" placeholder="Details..."></textarea>
                    </div>
                  </div>
                  <button className="w-full bg-red-950 text-white font-bold py-5 rounded-2xl hover:bg-red-900 transition-all shadow-lg text-[10px] uppercase tracking-[0.3em]">
                    {ui.formBtn}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 md:py-24 border-t border-stone-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <div className="font-serif text-3xl md:text-4xl text-slate-950 mb-2 leading-snug">{PROFILE_DATA.name[lang]}</div>
              <p className="text-amber-800 font-black text-[10px] uppercase tracking-[0.3em]">{ui.footerSubtitle}</p>
            </div>
            
            <div className="flex gap-10">
              <a 
                href={PROFILE_DATA.contact.social.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-red-950 hover:opacity-80 transition-all" 
                aria-label="Visit Facebook Profile"
              >
                <Facebook size={28} />
              </a>
              <a 
                href={`mailto:${PROFILE_DATA.contact.email[0]}`} 
                className="text-stone-300 hover:text-red-950 transition-colors" 
                aria-label="Send Email"
              >
                <Mail size={28} />
              </a>
            </div>

            <p className="text-stone-500 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-center md:text-right">
              &copy; {new Date().getFullYear()} {PROFILE_DATA.name.en}. {ui.footerRights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
