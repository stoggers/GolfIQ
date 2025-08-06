import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Target, 
  TrendingUp, 
  Smartphone, 
  BarChart3, 
  CheckCircle, 
  Star, 
  Users, 
  Shield, 
  Clock,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [handicap, setHandicap] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Smooth scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const header = document.getElementById('header');
      const navItems = document.querySelectorAll('.nav-item');
      const logo = document.getElementById('logo-text');
      
      if (header) {
        if (window.scrollY > 100) {
          header.classList.add('backdrop-blur-md', 'bg-white/90', 'shadow-lg');
          navItems.forEach(item => {
            item.classList.remove('text-gray-200');
            item.classList.add('text-gray-700');
          });
          if (logo) {
            logo.classList.remove('text-white');
            logo.classList.add('text-gray-900');
          }
        } else {
          header.classList.remove('backdrop-blur-md', 'bg-white/90', 'shadow-lg');
          navItems.forEach(item => {
            item.classList.remove('text-gray-700');
            item.classList.add('text-gray-200');
          });
          if (logo) {
            logo.classList.remove('text-gray-900');
            logo.classList.add('text-white');
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    if (!handicap) {
      setEmailError('Please select your handicap range');
      return;
    }

    // Simulate form submission
    console.log('Submitted:', { email, handicap });
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
      setHandicap('');
    }, 3000);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Sticky Header */}
      <header 
        id="header"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span id="logo-text" className="text-xl font-bold text-white transition-colors duration-300">GolfIQ</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('features')}
                className="nav-item text-gray-200 hover:text-green-400 transition-colors font-medium duration-300"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="nav-item text-gray-200 hover:text-green-400 transition-colors font-medium duration-300"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="nav-item text-gray-200 hover:text-green-400 transition-colors font-medium duration-300"
              >
                Reviews
              </button>
              <button 
                onClick={() => scrollToSection('waitlist')}
                className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors font-medium"
              >
                Get Early Access
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4 pt-4">
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-700 hover:text-green-600 transition-colors text-left font-medium"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-gray-700 hover:text-green-600 transition-colors text-left font-medium"
                >
                  How It Works
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-gray-700 hover:text-green-600 transition-colors text-left font-medium"
                >
                  Reviews
                </button>
                <button 
                  onClick={() => scrollToSection('waitlist')}
                  className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors font-medium text-center"
                >
                  Get Early Access
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('https://images.pexels.com/photos/54123/pexels-photo-54123.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`
          }}
        />
        
        <div className="relative z-10 container mx-auto px-6 py-20 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="text-green-400">The Smart Way to Improve Your Golf</span><br />
              Without Breaking the Bank
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
              AI-powered golf coaching that finds your biggest weaknesses and creates a personalised practice plan.
            </p>

            <div className="text-yellow-400 text-lg font-semibold mb-4">
              ⚡ Limited Early Access: 127 of 200 Spots Remaining
            </div>
            
            <button 
              onClick={() => scrollToSection('waitlist')}
              className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
            >
              <span>Claim Your Free Month Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>500+ golfers already lowering handicaps</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>30-day money back guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Does This Sound Like Your Last Round?
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              You're not alone. 87% of golfers haven't improved their handicap in 2+ years.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-red-100">
                <div className="text-red-500 text-6xl mb-4">😤</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  You chunked another wedge from 100 yards
                </h3>
                <p className="text-gray-600">
                  While your buddy sticks it to 6 feet. You know you need to "work on your short game" 
                  but have no idea which distances are actually killing your score.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-red-100">
                <div className="text-red-500 text-6xl mb-4">💸</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  You've spent $500+ on lessons this year
                </h3>
                <p className="text-gray-600">
                  Plus $300 on that launch monitor gathering dust. Meanwhile, 
                  GolfIQ costs less than a sleeve of Pro V1s per month.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-red-100">
                <div className="text-red-500 text-6xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Your pro told you to "hit more fairways"
                </h3>
                <p className="text-gray-600">
                  Gee, thanks. But what if your real problem is 3-putting from 20 feet? 
                  You're getting advice based on guesses, not data.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-red-100">
                <div className="text-red-500 text-6xl mb-4">⏰</div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  You leave the range feeling great...
                </h3>
                <p className="text-gray-600">
                  Then shoot 92 again. You practised for 2 hours but were hitting 
                  the wrong clubs at the wrong distances. Wasted effort hurts.
                </p>
              </div>
            </div>

            <div className="mt-12 p-6 bg-yellow-50 rounded-xl border-2 border-yellow-200">
              <p className="text-lg text-gray-800 font-medium">
                The average golfer wastes <span className="text-red-600 font-bold">$1,200/year</span> on 
                lessons, gadgets, and new clubs that don't address their actual weaknesses. 
                <span className="text-green-600 font-bold"> What if you knew exactly what to fix?</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Finally, A Golf Coach That Knows YOUR Game
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                GolfIQ analyses your actual performance and gives you specific, 
                actionable insights that lead to real improvement.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Track your rounds in 2 minutes</h3>
                    <p className="text-gray-600">
                      Quick post-round entry. No complicated setup or mid-round distractions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">AI analyses exactly where you're losing strokes</h3>
                    <p className="text-gray-600">
                      "Your approach shots from 120-140 yards cost you 4 strokes per round."
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Get specific practice plans</h3>
                    <p className="text-gray-600">
                      "Work on 7-iron accuracy from 140 yards" - no more guessing what to practise.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Compare your stats to tour pros and your handicap level</h3>
                    <p className="text-gray-600">
                      See realistic benchmarks and track your progress against meaningful targets.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Smartphone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">No sensors, no gadgets, just your phone</h3>
                    <p className="text-gray-600">
                      Simple, affordable, and always with you. Golf improvement shouldn't be complicated.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dashboard Mockup */}
              <div className="relative">
                <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl">
                  <div className="bg-white rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">Your Performance This Month</h3>
                      <div className="text-green-600 text-sm font-medium">↓ 2.3 strokes</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">87.2</div>
                        <div className="text-sm text-gray-600">Avg Score</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">68%</div>
                        <div className="text-sm text-gray-600">Fairways Hit</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Putting (2 putts)</span>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{width: '45%'}}></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Approach Shots</span>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-red-500 h-2 rounded-full" style={{width: '25%'}}></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Short Game</span>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-semibold text-orange-900 mb-2">This Week's Focus</h4>
                      <p className="text-sm text-orange-800">
                        Practice 7-iron shots from 140-150 yards. You're losing 1.2 strokes per round on these approaches.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="testimonials" className="py-20 bg-green-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Join 500+ Golfers Already Improving
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              See what golfers just like you are saying about GolfIQ
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-green-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-800 mb-4 text-lg italic">
                  "GolfIQ found I was losing 1.8 strokes per round on wedge shots from 70-90 yards. 
                  Spent 3 weeks practising just that distance with their drills. Now I'm sticking 
                  them inside 10 feet consistently."
                </p>
                <div className="bg-green-50 p-3 rounded-lg mb-4">
                  <p className="text-sm font-semibold text-green-800">
                    Week 1: Focused on contact • Week 3: Distance control • Week 6: Breaking 80 regularly
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                    M
                  </div>
                  <div className="ml-4 text-left">
                    <div className="font-semibold">Mike Thompson</div>
                    <div className="text-gray-600">16.2 → 12.8 in 8 weeks</div>
                    <div className="text-green-600 text-sm font-medium">Avg Score: 87 → 82</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-green-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-800 mb-4 text-lg italic">
                  "Was averaging 38 putts per round. GolfIQ showed I was leaving 20-footers 
                  6 feet short! Their lag putting drill changed everything. Now averaging 32 putts 
                  and finally broke 90 three times last month."
                </p>
                <div className="bg-green-50 p-3 rounded-lg mb-4">
                  <p className="text-sm font-semibold text-green-800">
                    Month 1: Lag putting • Month 2: 3-putt elimination • Month 3: Consistently under 90
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                    S
                  </div>
                  <div className="ml-4 text-left">
                    <div className="font-semibold">Sarah Mitchell</div>
                    <div className="text-gray-600">22.1 → 17.3 in 12 weeks</div>
                    <div className="text-green-600 text-sm font-medium">Best Round: 86 (was 94)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex items-center justify-center space-x-8 text-gray-600">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Average 2.5 stroke improvement</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>30-day money back guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Value Proposition Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why AI Spots What Humans Miss
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Your local pro watches you hit 10 balls. Our AI analyses 1,000+ data points 
                from every round you play.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-green-400">Human Golf Coach</h3>
                  <ul className="space-y-4 text-gray-300">
                    <li className="flex items-start space-x-3">
                      <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>Sees you once a month for 30 minutes</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>Costs $100+ per lesson</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>Guesses your on-course problems from range swings</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>Generic advice: "work on your short game"</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-green-400">GolfIQ AI Coach</h3>
                  <ul className="space-y-4 text-gray-300">
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Analyses every shot from every round</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Costs less than a sleeve of balls per month</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Uses actual round data, not driving range guesses</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Specific: "Practice 7-iron from 140 yards - costing you 1.3 strokes"</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-xl font-bold mb-6 text-center">How Our AI Works</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Pattern Recognition</h4>
                      <p className="text-gray-400 text-sm">
                        Identifies patterns across thousands of similar golfers at your skill level
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Statistical Analysis</h4>
                      <p className="text-gray-400 text-sm">
                        Calculates exactly how many strokes each weakness costs you per round
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Predictive Modeling</h4>
                      <p className="text-gray-400 text-sm">
                        Shows which improvements will have the biggest impact on your scores
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Continuous Learning</h4>
                      <p className="text-gray-400 text-sm">
                        Updates your practice plan as you improve, always focussing on your biggest opportunity
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-green-600 bg-opacity-20 rounded-lg border border-green-600">
                  <p className="text-center text-green-400 font-semibold">
                    Result: You practise exactly what will lower your scores fastest
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Everything You Need to Lower Your Handicap
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">2-Minute Round Entry</h3>
                <p className="text-gray-600 mb-2">
                  Log your round faster than writing on a scorecard
                </p>
                <p className="text-green-600 font-medium text-sm">
                  Which means: More time practising, less time tracking
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Know Your Exact Weaknesses</h3>
                <p className="text-gray-600 mb-2">
                  AI spots the 2-3 areas costing you the most strokes
                </p>
                <p className="text-green-600 font-medium text-sm">
                  Which means: Stop wasting time on things that don't matter
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Practise With Purpose</h3>
                <p className="text-gray-600 mb-2">
                  Get exact drills for YOUR specific problem areas
                </p>
                <p className="text-green-600 font-medium text-sm">
                  Which means: See improvement in weeks, not years
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Prove You're Improving</h3>
                <p className="text-gray-600 mb-2">
                  Track handicap drops with real data, not feelings
                </p>
                <p className="text-green-600 font-medium text-sm">
                  Which means: Stay motivated with visible progress
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Founding Member Special
            </h2>
            <p className="text-yellow-400 text-lg font-semibold mb-6">
              🔥 Only 73 founding memberships left at this price
            </p>
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="text-4xl font-bold text-green-400">$9.99/month</span>
              <span className="text-xl text-gray-400 line-through">$19.99</span>
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">50% OFF</span>
            </div>
            <p className="text-xl text-gray-300 mb-2">
              Lock in this price forever + get your first month FREE
            </p>
            <p className="text-sm text-gray-400 mb-8">
              Price increases to $19.99 on March 1st, 2025
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Unlimited round tracking</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>AI-powered insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Personalised practice plans</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Progress tracking</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Compare to pros & peers</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>30-day money back guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need to know before joining
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "How is this different from other golf apps?",
                  answer: "Most golf apps just track scores. GolfIQ uses AI to analyse your patterns and tell you exactly what to practise. Instead of generic tips, you get personalised drills based on YOUR specific weaknesses. It's like having a tour caddie who knows every shot you've ever hit."
                },
                {
                  question: "Do I need any special equipment or sensors?",
                  answer: "Nope! Just your phone. No launch monitors, no sensors, no complicated setup. After your round, spend 2 minutes entering basic stats (fairways, greens, putts) and our AI does the rest. We believe in keeping golf simple."
                },
                {
                  question: "How quickly will I see results?",
                  answer: "Most golfers see measurable improvement within 4-6 weeks. Why? Because you'll finally be practising what actually matters. Our data shows the average user drops 2.5 strokes in their first 60 days by focussing on their biggest weakness."
                },
                {
                  question: "What if I'm a beginner or high handicapper?",
                  answer: "Perfect! GolfIQ works great for golfers of all levels. The AI adapts to your skill level and gives appropriate goals. A 30 handicapper gets different insights than a 10 handicapper. We've helped complete beginners break 100 for the first time."
                },
                {
                  question: "Is there really a money-back guarantee?",
                  answer: "Absolutely. Try GolfIQ for 30 days. If you don't see improvement or aren't satisfied for any reason, we'll refund every penny. No questions asked. We're that confident you'll love it. Plus, your first month is free anyway!"
                },
                {
                  question: "When does the price go up?",
                  answer: "The founding member price of $9.99/month is only available until March 1st, 2025. After that, it increases to $19.99/month for new users. If you join now, you lock in the $9.99 price forever. That's our promise to early supporters."
                }
              ].map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">
                Still have questions? Email us at <a href="mailto:support@golfiq.ai" className="text-green-600 font-medium hover:underline">support@golfiq.ai</a>
              </p>
              <button 
                onClick={() => scrollToSection('waitlist')}
                className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
              >
                <span>I'm Ready to Improve My Game</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="waitlist" className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Finally Break 80? 90? 100?
            </h2>
            <p className="text-xl mb-4 text-green-100">
              Join 127 other golfers who've already claimed their spot.
            </p>
            <div className="bg-green-700 bg-opacity-50 rounded-xl p-4 mb-8 max-w-2xl mx-auto">
              <p className="text-yellow-300 font-semibold text-lg mb-2">
                ⏰ Limited Time: Get Founding Member Benefits
              </p>
              <ul className="text-white text-left space-y-2 max-w-md mx-auto">
                <li>✓ First month completely FREE</li>
                <li>✓ Lock in 50% off pricing forever ($9.99 vs $19.99)</li>
                <li>✓ Priority access to new features</li>
                <li>✓ Direct line to the founding team</li>
              </ul>
            </div>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-6 py-4 rounded-full text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-green-300"
                    required
                  />
                  
                  <select
                    value={handicap}
                    onChange={(e) => setHandicap(e.target.value)}
                    className="w-full px-6 py-4 rounded-full text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-green-300"
                    required
                  >
                    <option value="">What's your current handicap?</option>
                    <option value="10-15">10-15 Handicap</option>
                    <option value="16-20">16-20 Handicap</option>
                    <option value="21-25">21-25 Handicap</option>
                    <option value="25+">25+ Handicap</option>
                    <option value="beginner">Just getting started</option>
                  </select>
                  
                  {emailError && (
                    <p className="text-red-200 text-sm">{emailError}</p>
                  )}
                  
                  <button
                    type="submit"
                    className="w-full bg-white text-green-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Yes! Reserve My Spot Now
                  </button>
                </div>
              </form>
            ) : (
              <div className="max-w-lg mx-auto">
                <div className="bg-white text-green-600 px-8 py-6 rounded-2xl shadow-lg">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">You're In!</h3>
                  <p className="text-lg">
                    We'll notify you as soon as GolfIQ launches. 
                    Get ready to lower your handicap!
                  </p>
                </div>
              </div>
            )}
            
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-green-200">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>No spam, ever</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Join 500+ golfers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Free first month</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">GolfIQ</span>
            </div>
            
            <div className="flex items-center space-x-8 text-sm text-gray-400">
              <span>© 2025 GolfIQ. All rights reserved.</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;