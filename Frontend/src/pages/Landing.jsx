import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Heart,
  Calendar,
  BookOpen,
  CheckSquare,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Award,
  Bell,
  Lock,
  Menu,
  X,
  Plus,
  RotateCcw,
  Star,
  Download,
  Info,
} from 'lucide-react'
import heroImage from '../assets/images.jfif'

// High-quality Unsplash image slides showcasing diverse, supportive women & health wellness
const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1600',
    caption: 'Embrace every stage of your personal health story with soft clarity.'
  },
  {
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1600',
    caption: 'Gentle self-care routines built around your comfort and lifestyle.'
  },
  {
    url: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1600',
    caption: 'Walk into every care appointment confident, organized, and heard.'
  },
  {
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=1600',
    caption: 'You are never alone on your journey to lifelong breast wellness.'
  }
]

// Myth vs Fact Data
const MYTHS_AND_FACTS = [
  {
    id: 1,
    myth: "Breast cancer only affects women with a family history.",
    fact: "Over 85% of breast cancer diagnoses occur in women with NO family history. Regular self-awareness is essential for everyone.",
    category: "Awareness"
  },
  {
    id: 2,
    myth: "Breast self-checks require a strict, complicated medical technique.",
    fact: "It’s all about familiarity! Simply getting to know what is normal for your texture and appearance helps you notice changes quickly.",
    category: "Self-Care"
  },
  {
    id: 3,
    myth: "Finding a lump always means you have breast cancer.",
    fact: "Most breast lumps turn out to be benign cysts, fibrous tissue, or normal hormonal fluctuations. PinkPath helps you note them for your doctor.",
    category: "Health"
  }
]

// Testimonials Data
const TESTIMONIALS = [
  {
    quote: "PinkPath turned what used to be an anxiety-inducing reminder into a calm, gentle routine. I feel so prepared when I walk into my doctor's office.",
    author: "Elena Rostova",
    role: "User for 2 years",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
  },
  {
    quote: "Keeping track of slight changes over months gave my care team exactly what they needed. This app gives me immense peace of mind.",
    author: "Sarah Jenkins",
    role: "Breast Health Advocate",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300"
  },
  {
    quote: "The private symptom journal and doctor visit checklist changed how I approach my annual checkups. Beautiful and empowering.",
    author: "Amina Diallo",
    role: "PinkPath Member",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
  }
]

// FAQ Data
const FAQS = [
  {
    q: "Is PinkPath a medical diagnostic app?",
    a: "No, PinkPath is an educational wellness companion and personal logging space. It helps you track your routine, record questions, and learn breast health basics. It does not provide medical diagnoses or replace clinical care."
  },
  {
    q: "How is my private health data protected?",
    a: "Your data privacy is our highest priority. All personal notes, symptoms, and reminders stay encrypted on your device and private cloud storage with strict zero-knowledge protocols."
  },
  {
    q: "How often should I perform a breast self-check?",
    a: "Health experts generally suggest becoming familiar with your breast tissue once a month, ideally a few days after your period ends. PinkPath lets you set gentle, custom reminders that work for your schedule."
  },
  {
    q: "Can I share my notes with my doctor or specialist?",
    a: "Yes! PinkPath includes a one-click doctor summary export feature that generates a clean, concise PDF summary of your notes and questions for your visit."
  }
]

export default function App() {
  // Mobile Nav State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Hero Background Slideshow State
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  // Interactive Live Demo App State
  const [activeTab, setActiveTab] = useState('reminder')
  const [reminderFrequency, setReminderFrequency] = useState('Monthly (Post-cycle)')
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [notes, setNotes] = useState([
    { id: 1, date: 'Oct 12', text: 'Noticed slight tenderness on right side during exercise.' },
    { id: 2, date: 'Oct 18', text: 'Routine self-check done. No unusual lumps found.' }
  ])
  const [newNoteText, setNewNoteText] = useState('')
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Discuss family history with doctor', done: true },
    { id: 2, text: 'Ask about regular mammogram scheduling', done: true },
    { id: 3, text: 'Mention recent cycle variations', done: false }
  ])

  // Myth Flip Cards State
  const [flippedCards, setFlippedCards] = useState({})

  const toggleFlip = (id) => {
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }))
  }

  // Interactive Quiz State
  const [quizStep, setQuizStep] = useState(0)
  const [, setQuizAnswers] = useState({ frequency: '', goal: '' })

  const handleQuizAnswer = (key, val) => {
    setQuizAnswers(prev => ({ ...prev, [key]: val }))
    setQuizStep(prev => prev + 1)
  }

  const resetQuiz = () => {
    setQuizStep(0)
    setQuizAnswers({ frequency: '', goal: '' })
  }

  // Add Note Handler
  const handleAddNote = (e) => {
    e.preventDefault()
    if (!newNoteText.trim()) return
    const today = new Date()
    const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    setNotes([{ id: Date.now(), date: dateStr, text: newNoteText }, ...notes])
    setNewNoteText('')
  }

  // Toggle Checklist
  const toggleChecklistItem = (id) => {
    setChecklist(checklist.map(item => item.id === id ? { ...item, done: !item.done } : item))
  }

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="min-h-screen bg-rose-50/40 font-sans text-rose-950 selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden">
      
      {/* Dynamic Background Floating Elements & Gradients */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-linear-to-br from-rose-200/40 via-pink-100/30 to-amber-100/20 blur-3xl animate-pulse" />
        <div className="absolute top-[40%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tl from-pink-200/40 via-rose-100/30 to-purple-100/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-rose-100/50 via-peach-100/40 to-pink-200/30 blur-3xl" />
      </div>

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/75 border-b border-rose-100/80 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight bg-linear-to-r from-rose-900 via-pink-800 to-purple-900 bg-clip-text text-transparent">
                  PinkPath
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-rose-500 -mt-1">
                  Breast Health Companion
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-rose-800/80">
              <a href="#" className="transition-colors hover:text-rose-600">Home</a>
              <a href="#features" className="transition-colors hover:text-rose-600">Features</a>
              <a href="#myths" className="transition-colors hover:text-rose-600">Myths vs Facts</a>
              <a href="#quiz" className="transition-colors hover:text-rose-600">Self-Care Quiz</a>
              <a href="#faq" className="transition-colors hover:text-rose-600">FAQ</a>
            </nav>

            {/* Header Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="px-4 py-2 text-sm font-semibold text-rose-800 hover:text-rose-950 transition-colors">
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-rose-600 via-pink-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-all duration-300 hover:shadow-rose-500/40 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Start Free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-rose-800 rounded-xl hover:bg-rose-100/50"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 border-b border-rose-100 px-4 pt-3 pb-6 space-y-3 shadow-xl backdrop-blur-lg">
            <a
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-rose-800 font-medium hover:text-rose-600"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-rose-800 font-medium hover:text-rose-600"
            >
              Features
            </a>
            <a
              href="#myths"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-rose-800 font-medium hover:text-rose-600"
            >
              Myths vs Facts
            </a>
            <a
              href="#quiz"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-rose-800 font-medium hover:text-rose-600"
            >
              Self-Care Quiz
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-rose-800 font-medium hover:text-rose-600"
            >
              FAQ
            </a>
            <div className="pt-3 border-t border-rose-100 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center font-semibold text-rose-800 bg-rose-50 rounded-xl"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center font-semibold text-white bg-rose-600 rounded-xl shadow-md"
              >
                Start Your Private Space
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION WITH DYNAMIC SLIDESHOW */}
        <section className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center py-12 lg:py-20 overflow-hidden">
          
          {/* Slideshow Background Layer */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  idx === currentSlide ? 'opacity-35 scale-105' : 'opacity-0 scale-100'
                } transition-transform duration-8000`}
              >
                <img
                  src={slide.url}
                  alt="Empowered Woman"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
            {/* Soft Warm Gradients Over Slideshow */}
            <div className="absolute inset-0 bg-linear-to-r from-rose-50/95 via-rose-50/80 to-rose-100/70" />
            <div className="absolute inset-0 bg-linear-to-t from-rose-50 via-transparent to-rose-50/50" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column: Copy & CTA */}
              <div className="lg:col-span-7 text-center lg:text-left">
                
                {/* Breast Cancer Awareness Tag */}
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-300/60 bg-white/80 px-4 py-2 backdrop-blur-md shadow-sm mb-6">
                  {/* <span className="flex h-2.5 w-2.5 rounded-full bg-rose-500" /> */}
                  <Heart className="h-4 w-4 text-rose-500 fill-rose-500/20" />
                  <span className="text-xs sm:text-sm font-semibold tracking-wide text-rose-900">
                    Breast Cancer Awareness & Health Companion
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-rose-950 leading-[1.12]">
                  A gentle, empowering space for your{' '}
                  <span className="relative inline-block text-transparent bg-clip-text bg-linear-to-r from-rose-600 via-pink-600 to-purple-700">
                    breast health
                    <svg
                      className="absolute -bottom-2 left-0 w-full h-3 text-pink-300/70"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                    >
                      <path d="M0,15 Q50,0 100,15" stroke="currentColor" strokeWidth="4" fill="none" />
                    </svg>
                  </span>.
                </h1>

                <p className="mt-6 text-lg sm:text-xl text-rose-900/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  PinkPath helps you replace worry with calm consistency. Set private reminders, track subtle symptoms over time, and step into every care appointment confident and organized.
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link
                    to="/register"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-linear-to-r from-rose-600 via-pink-600 to-rose-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-rose-500/30 transition-all hover:shadow-rose-500/45 hover:-translate-y-1 active:translate-y-0"
                  >
                    <span>Start Your Private Space</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>

                  <a
                    href="#features"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-white/80 px-7 py-4 text-base font-semibold text-rose-900 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:border-rose-300 hover:shadow-md"
                  >
                    <span>Explore Features</span>
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="mt-8 pt-6 border-t border-rose-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm font-medium text-rose-800/70">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-rose-600" />
                    <span>Private & Confidential</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Heart className="h-4 w-4 text-pink-600" />
                    <span>No Pressure, Zero Judgment</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-purple-600" />
                    <span>Educational & Supportive</span>
                  </div>
                </div>

              </div>
              {/* Hero artwork: shown in the right-side visual area on large screens. */}
              <div className="hidden lg:col-span-5 lg:block">
                <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-2 shadow-2xl shadow-rose-900/10 backdrop-blur-sm">
                  <img
                    src={heroImage}
                    alt="A supportive breast health moment"
                    width="547"
                    height="365"
                    decoding="async"
                    className="aspect-4/3 w-full rounded-[1.35rem] object-cover object-center"
                  />
                </div>
              </div>
              

            </div>
          </div>
        </section>

        {/* STATS / IMPACT COUNTER BAR */}
        <section className="relative z-20 bg-linear-to-r from-rose-900 via-pink-900 to-purple-950 text-white py-10 shadow-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-rose-800/60">
              
              <div className="pt-4 lg:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-rose-200">1 in 8</p>
                <p className="mt-1 text-xs sm:text-sm text-rose-200/80 font-medium">Women develop breast cancer in their lifetime</p>
              </div>

              <div className="pt-4 lg:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-rose-200">99%</p>
                <p className="mt-1 text-xs sm:text-sm text-rose-200/80 font-medium">5-year survival rate when detected early</p>
              </div>

              <div className="pt-4 lg:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-rose-200">100%</p>
                <p className="mt-1 text-xs sm:text-sm text-rose-200/80 font-medium">Private & encrypted personal notes</p>
              </div>

              <div className="pt-4 lg:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-rose-200">Gentle</p>
                <p className="mt-1 text-xs sm:text-sm text-rose-200/80 font-medium">Calm, stress-free health management</p>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURES SHOWCASE */}
        <section id="features" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                Thoughtfully Designed
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-rose-950 tracking-tight">
                Everything you need to care for yourself with ease.
              </h2>
              <p className="mt-4 text-lg text-rose-800/80 leading-relaxed">
                No complicated clinical jargon. Just clear, compassionate tools that empower you between doctor visits.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              
              {/* Feature 1 */}
              <div className="group relative rounded-3xl border border-rose-200/70 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-rose-300">
                <div className="h-14 w-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Calendar className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-rose-950">Gentle Reminders</h3>
                <p className="mt-3 text-rose-800/80 text-sm leading-relaxed">
                  Set soft monthly reminders aligned with your natural menstrual cycle or schedule. Never forget a routine check again.
                </p>
                <ul className="mt-6 space-y-2 text-xs font-medium text-rose-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-rose-500" /> Customizable frequencies
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-rose-500" /> Non-intrusive phone notifications
                  </li>
                </ul>
              </div>

              {/* Feature 2 */}
              <div className="group relative rounded-3xl border border-rose-200/70 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-rose-300">
                <div className="h-14 w-14 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-rose-950">Private Symptom Diary</h3>
                <p className="mt-3 text-rose-800/80 text-sm leading-relaxed">
                  Log subtle changes, skin texture, tenderness, or lumps. Keeping a timeline removes uncertainty when talking to your care team.
                </p>
                <ul className="mt-6 space-y-2 text-xs font-medium text-rose-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-500" /> Encrypted zero-knowledge storage
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-pink-500" /> Easy timeline view over months
                  </li>
                </ul>
              </div>

              {/* Feature 3 */}
              <div className="group relative rounded-3xl border border-rose-200/70 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-rose-300">
                <div className="h-14 w-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <CheckSquare className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-rose-950">Appointment Prep & Export</h3>
                <p className="mt-3 text-rose-800/80 text-sm leading-relaxed">
                  Compile questions, symptoms, and family history into a structured list. Export a 1-page PDF summary for your doctor visit.
                </p>
                <ul className="mt-6 space-y-2 text-xs font-medium text-rose-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-500" /> Pre-built question templates
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-purple-500" /> 1-Click PDF export for doctors
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </section>

        {/* INTERACTIVE APP DEMO SECTION */}
        <section id="interactive-demo" className="py-20 bg-linear-to-b from-rose-100/50 via-rose-50/80 to-white relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                Try It Right Now
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-rose-950">
                Experience the PinkPath companion live.
              </h2>
              <p className="mt-3 text-rose-800/80">
                Click through the tabs below to test out the reminder setup, private note logging, and doctor checklist features.
              </p>
            </div>

            {/* Mock App Container */}
            <div className="max-w-4xl mx-auto rounded-3xl border border-rose-200 bg-white shadow-2xl overflow-hidden">
              
              {/* App Bar / Tabs */}
              <div className="bg-rose-900 text-white p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-rose-500 flex items-center justify-center text-white font-bold">
                    <Heart className="h-5 w-5 fill-white/20" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">PinkPath Interactive Sandbox</h3>
                    <p className="text-xs text-rose-200">Simulate your daily health routine</p>
                  </div>
                </div>

                {/* Tab Controls */}
                <div className="flex rounded-2xl bg-rose-950/60 p-1 space-x-1 text-xs sm:text-sm font-semibold">
                  <button
                    onClick={() => setActiveTab('reminder')}
                    className={`px-3 sm:px-4 py-2 rounded-xl transition-all ${
                      activeTab === 'reminder' ? 'bg-rose-500 text-white shadow' : 'text-rose-200 hover:text-white'
                    }`}
                  >
                    Reminders
                  </button>
                  <button
                    onClick={() => setActiveTab('notes')}
                    className={`px-3 sm:px-4 py-2 rounded-xl transition-all ${
                      activeTab === 'notes' ? 'bg-rose-500 text-white shadow' : 'text-rose-200 hover:text-white'
                    }`}
                  >
                    Symptom Journal
                  </button>
                  <button
                    onClick={() => setActiveTab('checklist')}
                    className={`px-3 sm:px-4 py-2 rounded-xl transition-all ${
                      activeTab === 'checklist' ? 'bg-rose-500 text-white shadow' : 'text-rose-200 hover:text-white'
                    }`}
                  >
                    Doctor Checklist
                  </button>
                </div>
              </div>

              {/* Tab Content 1: Reminders */}
              {activeTab === 'reminder' && (
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-rose-50 border border-rose-200">
                    <div>
                      <h4 className="font-bold text-rose-950">Self-Check Nudges</h4>
                      <p className="text-xs text-rose-700 mt-0.5">Receive gentle push notifications on your phone.</p>
                    </div>
                    <button
                      onClick={() => setReminderEnabled(!reminderEnabled)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        reminderEnabled ? 'bg-rose-600' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          reminderEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-rose-900 uppercase tracking-wide mb-2">
                      Choose Your Preferred Frequency
                    </label>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {['Monthly (Post-cycle)', 'Bi-weekly Check-in', 'Custom Schedule'].map((freq) => (
                        <button
                          key={freq}
                          onClick={() => setReminderFrequency(freq)}
                          className={`p-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all ${
                            reminderFrequency === freq
                              ? 'border-rose-500 bg-rose-500 text-white shadow-md'
                              : 'border-rose-200 bg-white text-rose-900 hover:bg-rose-50'
                          }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-dashed border-rose-300 p-4 text-center text-xs text-rose-700 bg-rose-50/30">
                    <Bell className="h-5 w-5 text-rose-500 mx-auto mb-1 animate-bounce" />
                    Preview: "Hi Maya 🌸 Gentle reminder for your monthly 5-minute self check-in!"
                  </div>
                </div>
              )}

              {/* Tab Content 2: Symptom Notes */}
              {activeTab === 'notes' && (
                <div className="p-6 sm:p-8 space-y-6">
                  <form onSubmit={handleAddNote} className="flex gap-2">
                    <input
                      type="text"
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                      placeholder="Type a observation or question (e.g. 'Slight tenderness on left breast')..."
                      className="flex-1 rounded-2xl border border-rose-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <button
                      type="submit"
                      className="px-5 py-3 rounded-2xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition-colors flex items-center gap-1"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Log Note</span>
                    </button>
                  </form>

                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-rose-500">Your Private Entries</p>
                    {notes.map((note) => (
                      <div key={note.id} className="p-4 rounded-2xl border border-rose-100 bg-rose-50/50 flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider">{note.date}</span>
                          <p className="text-sm font-medium text-rose-950 mt-1">{note.text}</p>
                        </div>
                        <Lock className="h-4 w-4 text-rose-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab Content 3: Doctor Checklist */}
              {activeTab === 'checklist' && (
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-rose-100">
                    <h4 className="font-bold text-rose-950 text-sm">Questions for Dr. Lawson (Upcoming Visit)</h4>
                    <span className="text-xs text-rose-600 font-semibold">
                      {checklist.filter(i => i.done).length} of {checklist.length} Completed
                    </span>
                  </div>

                  <div className="space-y-3">
                    {checklist.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleChecklistItem(item.id)}
                        className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                          item.done
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
                            : 'border-rose-200 bg-white hover:bg-rose-50/50 text-rose-950'
                        }`}
                      >
                        <span className={`text-sm font-medium ${item.done ? 'line-through opacity-70' : ''}`}>
                          {item.text}
                        </span>
                        <div
                          className={`h-5 w-5 rounded-lg border flex items-center justify-center ${
                            item.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-rose-300'
                          }`}
                        >
                          {item.done && <CheckSquare className="h-3.5 w-3.5" />}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-100 text-rose-800 text-xs font-bold hover:bg-rose-200 transition-colors">
                      <Download className="h-3.5 w-3.5" />
                      Download 1-Page Doctor Summary (PDF)
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        </section>

        {/* MYTH VS FACT INTERACTIVE FLIP CARDS */}
        <section id="myths" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                Awareness & Education
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-rose-950">
                Dispelling Breast Health Myths
              </h2>
              <p className="mt-3 text-rose-800/80">
                Click any card below to flip it over and unlock the medical reality behind common misconceptions.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {MYTHS_AND_FACTS.map((item) => {
                const isFlipped = flippedCards[item.id]
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleFlip(item.id)}
                    className="h-80 cursor-pointer perspective-1000"
                  >
                    <div
                      className={`relative w-full h-full rounded-3xl transition-all duration-500 shadow-lg border border-rose-200/80 ${
                        isFlipped ? 'bg-rose-900 text-white' : 'bg-white text-rose-950'
                      } p-8 flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                            isFlipped ? 'bg-rose-800 text-rose-200' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {item.category}
                          </span>
                          <RotateCcw className={`h-4 w-4 ${isFlipped ? 'text-rose-300' : 'text-rose-400'}`} />
                        </div>

                        {!isFlipped ? (
                          <div>
                            <p className="text-xs font-bold uppercase text-rose-500 tracking-wide">Common Myth</p>
                            <h3 className="mt-2 text-xl font-bold leading-snug">"{item.myth}"</h3>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold uppercase text-pink-300 tracking-wide">Medical Fact</p>
                            <p className="mt-2 text-base leading-relaxed text-rose-100 font-medium">{item.fact}</p>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-rose-200/20 text-xs font-semibold flex items-center justify-between">
                        <span>{isFlipped ? 'Click to show myth' : 'Click to flip for fact'}</span>
                        <Info className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </section>

        {/* SELF-CARE INTERACTIVE QUIZ / RHYTHM WIDGET */}
        <section id="quiz" className="py-20 bg-linear-to-r from-rose-900 via-pink-900 to-purple-900 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            
            <span className="text-xs font-bold uppercase tracking-widest text-pink-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
              Personalized Rhythm Quiz
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold">
              Discover Your Breast Health Routine
            </h2>
            <p className="mt-2 text-rose-200 text-sm max-w-xl mx-auto">
              Answer 2 quick questions to see how PinkPath adapts to your individual lifestyle.
            </p>

            <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl text-left max-w-2xl mx-auto">
              
              {quizStep === 0 && (
                <div>
                  <p className="text-xs font-bold uppercase text-pink-300 tracking-wider">Step 1 of 2</p>
                  <h3 className="text-xl font-bold mt-1">How often do you currently perform breast self-checks?</h3>
                  
                  <div className="mt-6 space-y-3">
                    {[
                      'Rarely or never (I forget or feel unsure)',
                      'Occasionally when I remember',
                      'Monthly on a regular schedule'
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleQuizAnswer('frequency', opt)}
                        className="w-full text-left p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-medium text-sm"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quizStep === 1 && (
                <div>
                  <p className="text-xs font-bold uppercase text-pink-300 tracking-wider">Step 2 of 2</p>
                  <h3 className="text-xl font-bold mt-1">What is your primary goal for your health journey?</h3>
                  
                  <div className="mt-6 space-y-3">
                    {[
                      'Building a stress-free monthly self-check habit',
                      'Organizing questions for upcoming doctor visits',
                      'Keeping a private timeline of body observations'
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleQuizAnswer('goal', opt)}
                        className="w-full text-left p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-medium text-sm"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quizStep === 2 && (
                <div className="text-center py-4">
                  <div className="h-14 w-14 rounded-full bg-pink-500 text-white flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold">Your Ideal Path is Ready!</h3>
                  <p className="mt-2 text-rose-200 text-sm leading-relaxed max-w-md mx-auto">
                    Based on your choices, PinkPath will configure gentle monthly reminders and focus on your doctor appointment prep checklist.
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button
                      onClick={resetQuiz}
                      className="px-4 py-2 rounded-xl bg-white/20 text-xs font-semibold hover:bg-white/30"
                    >
                      Retake Quiz
                    </button>
                    <Link
                      to="/register"
                      className="px-6 py-2.5 rounded-xl bg-pink-500 text-white font-bold text-sm shadow-lg hover:bg-pink-400"
                    >
                      Claim Your Free Setup
                    </Link>
                  </div>
                </div>
              )}

            </div>

          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                Stories of Support
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-rose-950">
                Loved by women & health advocates
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="rounded-3xl border border-rose-200/80 bg-white p-8 shadow-md flex flex-col justify-between">
                  <div>
                    <div className="flex text-amber-400 space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-rose-900 text-sm leading-relaxed font-medium">"{t.quote}"</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-rose-100 flex items-center gap-3">
                    <img src={t.avatar} alt={t.author} className="h-10 w-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-bold text-rose-950">{t.author}</p>
                      <p className="text-xs text-rose-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PRIVACY & SECURITY REASSURANCE */}
        <section className="py-16 bg-rose-950 text-white relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900 border border-rose-800 text-xs font-semibold text-rose-300 mb-4">
                  <Lock className="h-3.5 w-3.5" /> Zero Data Selling Guarantee
                </div>
                <h2 className="text-3xl font-extrabold">Your personal health story is strictly yours.</h2>
                <p className="mt-3 text-rose-200 text-sm leading-relaxed max-w-2xl">
                  PinkPath operates under strict data privacy principles. We never sell, monetize, or disclose your private symptoms or notes to third parties or advertisers.
                </p>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <Link
                  to="/register"
                  className="px-8 py-4 rounded-2xl bg-linear-to-r from-rose-500 to-pink-500 font-bold text-white shadow-xl hover:shadow-rose-500/30 transition-all"
                >
                  Create Private Account
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                Clear Answers
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-rose-950">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-rose-200 bg-white overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full text-left p-5 sm:p-6 font-bold text-rose-950 flex items-center justify-between gap-4 hover:bg-rose-50/50"
                  >
                    <span>{faq.q}</span>
                    {openFaq === idx ? (
                      <ChevronUp className="h-5 w-5 text-rose-500 shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-rose-400 shrink-0" />
                    )}
                  </button>

                  {openFaq === idx && (
                    <div className="px-5 pb-6 sm:px-6 text-sm text-rose-800/80 leading-relaxed border-t border-rose-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-rose-950 text-white border-t border-rose-900 pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-rose-900">
            
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2">
                {/* <div className="h-8 w-8 rounded-xl bg-rose-500 flex items-center justify-center text-white">
                  <Heart className="h-4 w-4 fill-white/20" />
                </div> */}
                <span className="text-3xl font-bold">PinkPath</span>
              </div>
              <p className="mt-3 text-xs text-rose-300 leading-relaxed">
                Empowering women with gentle, stress-free breast health tracking and awareness tools.
              </p>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-rose-400 mb-4">Navigation</p>
              <ul className="space-y-2 text-xs text-rose-200">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                
                <li><a href="#myths" className="hover:text-white">Myths & Facts</a></li>
                <li><a href="#quiz" className="hover:text-white">Health Quiz</a></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-rose-400 mb-4">Awareness</p>
              <ul className="space-y-2 text-xs text-rose-200">
                <li><a href="#faq" className="hover:text-white">Self-Check Guide</a></li>
                <li><a href="#faq" className="hover:text-white">Mammogram Basics</a></li>
                <li><a href="#faq" className="hover:text-white">Doctor Visit Prep</a></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-rose-400 mb-4">Stay Connected</p>
              <p className="text-xs text-rose-300 mb-3">Sign up for gentle monthly health tips:</p>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full px-3 py-2 rounded-xl bg-rose-900 border border-rose-800 text-xs text-white focus:outline-none"
                />
                <button type="submit" className="px-3 py-2 rounded-xl bg-rose-600 text-xs font-bold hover:bg-rose-500">
                  Join
                </button>
              </form>
            </div>

          </div>

          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-rose-400">
            <p>© {new Date().getFullYear()} PinkPath. Educational wellness app — not clinical diagnosis.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Medical Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
