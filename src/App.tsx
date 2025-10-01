import React, { useState, useEffect, useRef } from 'react';
import { Target, Users, Clock, MapPin, Phone, Mail, Calendar, Award, Shield, Zap, Instagram, Facebook, Youtube, Heart, User, Trophy, CheckCircle, Quote } from 'lucide-react';
import { BoxingNavigationMenu } from './components/ui/boxing-navigation-menu';
import FaultyTerminal from './components/ui/faulty-terminal';
import { ContactForm } from './components/ContactForm';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Smooth scroll to section function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle phone calls
  const handlePhoneCall = (phoneNumber: string) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  // Handle email
  const handleEmail = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  // Handle program enrollment
  const handleProgramEnrollment = (programName: string) => {
    // Scroll to contact section and highlight enrollment
    scrollToSection('contact');
    // Could also open a modal or form in the future
  };

  useEffect(() => {
    // Ultra-optimized IntersectionObserver
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.id;
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(sectionId));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px'
      }
    );

    // Ultra-optimized scroll handler
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  const heroImages = [
    {
      url: "/original-FDD67514-FE8D-4823-B38B-0FD4DE89036E (2).jpeg",
      alt: "Purpose Boxing Club - Boxer preparing with hand wraps, focused and determined"
    }
  ];


  const membershipTiers = [
    {
      name: "DROP-IN CLASS",
      price: "$20",
      period: "/class",
      description: "Perfect for trying out our programs",
      features: [
        "Single Class Access",
        "Perfect for Beginners",
        "No Long-term Commitment",
        "Equipment Provided",
        "All Skill Levels Welcome",
        "Meet Our Community"
      ],
      popular: false,
    },
    {
      name: "PRIVATE TRAINING",
      price: "$35",
      period: "/session",
      description: "One-on-one personalized instruction",
      features: [
        "Personal Training Sessions",
        "Customized Training Plans",
        "Flexible Scheduling",
        "Members Rate: $35/session",
        "Non-Members: $50/session",
        "Accelerated Skill Development",
        "Personal Coaching & Guidance"
      ],
      popular: false,
    }
  ];

  const coaches = [
    {
      name: "Emerson",
      title: "Head Coach & Founder",
      experience: "Professional boxing trainer and gym founder",
      encouragement: "Train with purpose, discipline, and relentless dedication to becoming your best self.",
      image: "/final-purpose-img-2.png",
      specialty: "Boxing Fundamentals & Advanced Training",
      phone: "+1 (509) 470-2099"
    }
  ];

  const programs = [
    {
      title: "Women's Boxing",
      description: "Empowering women through boxing in a supportive, community-centered environment with strong sisterhood and confidence building.",
      image: "/final-purpose-img-3.png",
      duration: "Tuesdays & Thursdays | 6:30 PM – 7:30 PM",
      level: "All Levels",
      includes: "Women-Only Classes, Supportive Community, Self-Defense Training, Confidence Building",
      icon: <Users className="w-8 h-8" />,
    },
    {
      title: "Intro to Boxing",
      description: "Perfect for beginners! Master fundamental boxing combinations, footwork, and technique while building discipline and confidence.",
      image: "/final-purpose-img-1.png",
      duration: "Mondays & Wednesdays | 5:30 PM – 6:30 PM",
      level: "Beginner Friendly",
      includes: "Equipment Provided, Combination Training, Fundamentals Focus, All Ages Welcome",
      icon: <Target className="w-8 h-8" />,
    },
    {
      title: "Youth Boxing Program",
      description: "Building character and confidence in young people through boxing fundamentals and positive mentorship.",
      image: "/final-purpose-img-2.png",
      duration: "Tuesdays & Thursdays | 5:30 PM – 6:30 PM",
      level: "Youth (Ages 8-17)",
      includes: "Character Building, Life Skills, Personal Development, Age-Appropriate Training",
      icon: <Heart className="w-8 h-8" />,
    },
    {
      title: "Competition Team",
      description: "Advanced training for dedicated boxers seeking to compete with discipline, respect, and excellence.",
      image: "/final-purpose-img-3.png",
      duration: "Mondays & Wednesdays | 6:30 PM – 7:30 PM",
      level: "Advanced",
      includes: "Competition Prep, Advanced Techniques, Mental Conditioning, Tournament Training",
      icon: <Trophy className="w-8 h-8" />,
    }
  ];

  const schedule = [
    { 
      day: 'Monday', 
      classes: [
        { time: '5:30 PM – 6:30 PM', class: 'Intro to Boxing' }, 
        { time: '6:30 PM – 7:30 PM', class: 'Competition Team' }
      ] 
    },
    { 
      day: 'Tuesday', 
      classes: [
        { time: '5:30 PM – 6:30 PM', class: 'Youth Boxing Program' }, 
        { time: '6:30 PM – 7:30 PM', class: "Women's Boxing" }
      ] 
    },
    { 
      day: 'Wednesday', 
      classes: [
        { time: '5:30 PM – 6:30 PM', class: 'Intro to Boxing' }, 
        { time: '6:30 PM – 7:30 PM', class: 'Competition Team' }
      ] 
    },
    { 
      day: 'Thursday', 
      classes: [
        { time: '5:30 PM – 6:30 PM', class: 'Youth Boxing Program' }, 
        { time: '6:30 PM – 7:30 PM', class: "Women's Boxing" }
      ] 
    },
    { 
      day: 'Friday', 
      classes: [
        { time: 'By Appointment', class: 'Private Training' }
      ] 
    },
    { 
      day: 'Saturday', 
      classes: [
        { time: 'By Appointment', class: 'Private Training' },
        { time: '10:00 AM – 12:00 PM', class: 'Open Gym (Members)' }
      ] 
    },
    { 
      day: 'Sunday', 
      classes: [
        { time: 'Closed', class: 'Free Rest Day' }
      ] 
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black font-light scroll-container">
      {/* Professional Navigation Menu */}
      <div className="fixed-optimized">
        <BoxingNavigationMenu />
      </div>
      
      {/* Hero Section */}
      <section id="home" className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-black via-gray-900 to-amber-900/20" style={{ minHeight: '100vh' }}>
        
        {/* Terminal Effect Background - Subtle and Professional */}
        <div className="absolute inset-0 z-5 opacity-70">
          <FaultyTerminal
            scale={4.0}
            gridMul={[4, 3]}
            digitSize={3.0}
            timeScale={0.8}
            scanlineIntensity={1.2}
            glitchAmount={1}
            flickerAmount={1.2}
            noiseAmp={2.0}
            chromaticAberration={0}
            dither={0.5}
            curvature={0}
            tint="#d97706"
            mouseReact={true}
            mouseStrength={1.0}
            dpr={1}
            pageLoadAnimation={true}
            brightness={2.0}
          />
        </div>
        
        {/* Static Background Image */}
        <div className="absolute inset-0 z-10">
          <img 
            src={heroImages[0].url}
            alt={heroImages[0].alt}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 to-transparent" />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4 -mt-12">
          {/* Main Heading */}
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black mb-1 leading-none tracking-tight drop-shadow-2xl" style={{ minHeight: '120px' }}>
            <div className="relative backdrop-blur-sm bg-black/20 rounded-2xl px-8 py-4 border border-amber-400/20">
              <span className="text-white">PURPOSE </span>
              <span className="text-amber-400">BOXING </span>
              <span className="text-amber-400">CLUB</span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"></div>
            </div>
          </h1>
          
          {/* Tagline */}
          <p className="text-white text-lg md:text-2xl lg:text-3xl font-light mb-4 max-w-4xl leading-relaxed tracking-wide" style={{ minHeight: '40px' }}>
            <span className="backdrop-blur-sm bg-black/20 rounded-xl px-6 py-2 border border-amber-400/20">WHERE FAITH AND FIGHTER BECOME ONE</span>
          </p>
          
          {/* Bible Verse */}
          <div className="mb-6" style={{ minHeight: '120px' }}>
            <div className="bg-black/40 backdrop-blur-md border border-amber-400/50 rounded-2xl px-6 py-5 max-w-2xl mx-auto shadow-2xl hover:bg-black/50 transition-all duration-300">
              <Quote className="w-8 h-8 text-amber-400 mx-auto mb-4 drop-shadow-lg" />
              <p className="text-amber-400 text-lg md:text-xl italic font-serif leading-relaxed mb-2">
            "I have fought the good fight, I have finished the race, and I have remained faithful." — 2 Timothy 4:7
          </p>
            </div>
          </div>
          
          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 mb-6" style={{ minHeight: '72px' }}>
            <a 
              onClick={() => scrollToSection('contact')}
              className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-6 px-12 rounded-full transition-all duration-300 text-lg tracking-wide shadow-2xl hover:shadow-amber-500/50 transform hover:-translate-y-1 backdrop-blur-sm border border-amber-400/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-3">
                <Phone className="w-6 h-6" />
                <span>START YOUR JOURNEY</span>
              </div>
            </a>
            
            <a 
              onClick={() => scrollToSection('programs')}
              className="group border-2 border-amber-400/40 hover:border-amber-400 text-white hover:text-amber-400 backdrop-blur-md bg-black/20 hover:bg-amber-400/20 font-semibold py-6 px-12 rounded-full transition-all duration-300 text-lg tracking-wide shadow-2xl transform hover:-translate-y-1"
            >
              <div className="flex items-center space-x-3">
                <Target className="w-6 h-6" />
                <span>VIEW PROGRAMS</span>
              </div>
            </a>
          </div>
          
          {/* Social Proof Badge - Moved under buttons */}
          <div className="mt-4" style={{ minHeight: '56px' }}>
            <div className="inline-flex items-center bg-black/30 backdrop-blur-md border border-amber-400/40 rounded-full px-6 py-3 shadow-xl hover:bg-black/40 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-amber-600 border-2 border-white flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-700 border-2 border-white flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-800 border-2 border-white flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="text-white font-semibold">
                  <span className="text-amber-300 font-bold">100+</span> 
                  <span className="text-sm ml-1">members trained</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Circular Logo - Top Right */}
        <div className="absolute top-8 right-8 z-30 animate-fadeIn animate-optimized fixed-optimized" style={{ animationDelay: '0.1s' }}>
          <img 
            src="/Purpose Boxing_Light (5).png" 
            alt="Purpose Boxing Club Circular Logo" 
            className="w-20 h-20 max-w-none shadow-xl rounded-full"
            loading="eager"
            decoding="async"
            style={{ width: '80px', height: '80px' }}
          />
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="text-amber-400/60 text-sm font-medium tracking-widest uppercase mb-6">THE PURPOSE BOXING PROGRAMS</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white tracking-tight">
              <span className="text-amber-400">4+</span> Training Methods
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">Discover your path to strength through comprehensive training programs designed to build physical and mental discipline</p>
            
            {/* Enhanced Program Stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-12">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-amber-400/20 rounded-xl px-6 py-4">
                <div className="text-2xl font-bold text-amber-400">100+</div>
                <div className="text-sm text-gray-300">Active Members</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-amber-400/20 rounded-xl px-6 py-4">
                <div className="text-2xl font-bold text-amber-400">4</div>
                <div className="text-sm text-gray-300">Program Types</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-amber-400/20 rounded-xl px-6 py-4">
                <div className="text-2xl font-bold text-amber-400">6</div>
                <div className="text-sm text-gray-300">Days Per Week</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-amber-400/20 rounded-xl px-6 py-4">
                <div className="text-2xl font-bold text-amber-400">All</div>
                <div className="text-sm text-gray-300">Skill Levels</div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="group bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-2 relative" style={{ minHeight: '800px' }}>
                
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Level Badge */}
                  <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-sm text-black px-3 py-1 rounded-full text-xs font-bold">
                    {program.level}
                  </div>
                  
                  {/* Icon */}
                  <div className="absolute bottom-4 left-4 text-amber-400 bg-black/50 backdrop-blur-sm rounded-full p-3">
                    {program.icon}
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative p-6 z-10 flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-amber-400/20 rounded-lg flex items-center justify-center mr-3">
                      {program.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{program.title}</h3>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">{program.description}</p>
                  
                  {/* Schedule */}
                  <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-3 mb-4">
                    <div className="flex items-center mb-2">
                      <Clock className="w-4 h-4 text-amber-400 mr-2" />
                      <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Schedule</span>
                    </div>
                    <p className="text-white text-sm font-semibold">{program.duration}</p>
                  </div>
                  
                  {/* What You'll Learn */}
                  <div className="bg-gray-800/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center mb-2">
                      <div className="w-4 h-4 bg-green-400 rounded-full mr-2"></div>
                      <span className="text-green-400 text-xs font-bold uppercase tracking-wider">What You'll Learn</span>
                    </div>
                    <ul className="text-gray-300 text-xs space-y-1">
                      {program.title === "Women's Boxing" && (
                        <>
                          <li>• Fundamental boxing techniques & combinations</li>
                          <li>• Self-defense strategies & confidence building</li>
                          <li>• Strength training & cardiovascular conditioning</li>
                          <li>• Mental resilience & stress management</li>
                        </>
                      )}
                      {program.title === "Intro to Boxing" && (
                        <>
                          <li>• Basic stance, footwork & movement patterns</li>
                          <li>• Jab, cross, hook & uppercut techniques</li>
                          <li>• Defensive skills & head movement</li>
                          <li>• Proper breathing & rhythm development</li>
                        </>
                      )}
                      {program.title === "Youth Boxing Program" && (
                        <>
                          <li>• Age-appropriate boxing fundamentals</li>
                          <li>• Discipline, respect & sportsmanship</li>
                          <li>• Goal setting & achievement strategies</li>
                          <li>• Conflict resolution & leadership skills</li>
                        </>
                      )}
                      {program.title === "Competition Team" && (
                        <>
                          <li>• Advanced combinations & counter-attacks</li>
                          <li>• Ring strategy & fight preparation</li>
                          <li>• Mental conditioning & pressure training</li>
                          <li>• Tournament rules & competition etiquette</li>
                        </>
                      )}
                    </ul>
                  </div>
                  
                  {/* Training Benefits */}
                  <div className="bg-gray-800/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center mb-2">
                      <div className="w-4 h-4 bg-blue-400 rounded-full mr-2"></div>
                      <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Training Benefits</span>
                    </div>
                    <ul className="text-gray-300 text-xs space-y-1">
                      <li>• Improved cardiovascular health & endurance</li>
                      <li>• Enhanced strength, speed & coordination</li>
                      <li>• Stress relief & mental clarity</li>
                      <li>• Increased self-confidence & discipline</li>
                    </ul>
                  </div>
                  
                  {/* Includes Section */}
                  <div className="bg-gray-800/30 rounded-lg p-3 mb-4 border-l-4 border-amber-400">
                    <div className="flex items-center mb-2">
                      <div className="w-4 h-4 bg-amber-400 rounded-full mr-2"></div>
                      <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Program Includes</span>
                    </div>
                    <p className="text-gray-300 text-xs">{program.includes}</p>
                  </div>
                  
                  {/* Pricing Info */}
                  <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-400/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">Drop-in Rate</div>
                        <div className="text-white font-bold">$20/class</div>
                      </div>
                      <div className="text-right">
                        <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">Private Training</div>
                        <div className="text-white font-bold">$35/session</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Button - positioned at bottom */}
                  <button 
                    onClick={() => handleProgramEnrollment(program.title)}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-sm tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-auto"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>START TRAINING</span>
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Additional Program Information */}
          <div className="mt-16 text-center">
            <div className="bg-gray-900/50 backdrop-blur-sm border border-amber-400/20 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose Purpose Boxing Club?</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-amber-400" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Professional Instruction</h4>
                  <p className="text-gray-300 text-sm">Expert coaching with personalized attention for every skill level</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 text-amber-400" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Faith-Centered Community</h4>
                  <p className="text-gray-300 text-sm">Train with purpose in a supportive, values-driven environment</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-6 h-6 text-amber-400" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">Proven Results</h4>
                  <p className="text-gray-300 text-sm">Transform your body, mind, and spirit through dedicated training</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Pricing Summary */}
          <div className="mt-16 bg-gradient-to-r from-amber-600/10 to-amber-800/10 rounded-2xl p-8 border border-amber-500/20">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Membership Pricing</h3>
              <p className="text-gray-300">Choose the option that works best for your training goals</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-black/30 rounded-xl border border-amber-500/20">
                <div className="text-2xl font-bold text-amber-400 mb-2">$60</div>
                <div className="text-white font-semibold mb-1">Monthly Membership</div>
                <div className="text-gray-400 text-sm">Unlimited classes</div>
              </div>
              
              <div className="text-center p-6 bg-black/30 rounded-xl border border-amber-500/20">
                <div className="text-2xl font-bold text-amber-400 mb-2">$20</div>
                <div className="text-white font-semibold mb-1">Drop-In Class</div>
                <div className="text-gray-400 text-sm">Single session</div>
              </div>
              
              <div className="text-center p-6 bg-black/30 rounded-xl border border-amber-500/20">
                <div className="text-2xl font-bold text-amber-400 mb-2">$35</div>
                <div className="text-white font-semibold mb-1">Private Lesson</div>
                <div className="text-gray-400 text-sm">Members only</div>
              </div>
              
              <div className="text-center p-6 bg-black/30 rounded-xl border border-amber-500/20">
                <div className="text-2xl font-bold text-amber-400 mb-2">$50</div>
                <div className="text-white font-semibold mb-1">Private Lesson</div>
                <div className="text-gray-400 text-sm">Non-members</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Membership Section */}
      <section id="membership" className="py-32 bg-black relative overflow-hidden">
        {/* Dynamic Background with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-amber-900/20 z-10" />
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        {/* Comparison Hero Section */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 mb-32">
          <div className="text-center mb-16">
            <div className="text-amber-400/60 text-sm font-medium tracking-widest uppercase mb-6">THE CHOICE IS YOURS</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif drop-shadow-lg">
              Transform Your Life
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">Every day you have a choice. Which path will you choose?</p>
          </div>
          
          {/* VS Comparison */}
          <div className="relative max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
              
              {/* Left Side - Stay Inactive */}
              <div className="relative">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center bg-red-500/20 border border-red-500/40 rounded-full px-4 py-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                    <span className="text-red-400 text-sm font-bold uppercase tracking-wider">FAIL TO ACHIEVE</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Inactive</h3>
                  <p className="text-gray-400 leading-relaxed mb-8">
                    Continue the same routine, avoiding challenges, staying in your comfort zone, 
                    missing opportunities for growth and transformation.
                  </p>
                </div>
                
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 mb-8">
                  <ul className="space-y-4">
                    <li className="flex items-start text-gray-400">
                      <div className="w-6 h-6 border-2 border-red-500/40 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span>Limited physical fitness and energy</span>
                    </li>
                    <li className="flex items-start text-gray-400">
                      <div className="w-6 h-6 border-2 border-red-500/40 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span>Missed opportunities for personal growth</span>
                    </li>
                    <li className="flex items-start text-gray-400">
                      <div className="w-6 h-6 border-2 border-red-500/40 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span>Lack of discipline and mental toughness</span>
                    </li>
                    <li className="flex items-start text-gray-400">
                      <div className="w-6 h-6 border-2 border-red-500/40 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span>Missing out on supportive community</span>
                    </li>
                    <li className="flex items-start text-gray-400">
                      <div className="w-6 h-6 border-2 border-red-500/40 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                      <span>Settling for mediocrity</span>
                    </li>
                  </ul>
                </div>
                
                <button 
                  disabled
                  className="w-full bg-gray-700/50 text-gray-500 font-bold py-4 px-8 rounded-full cursor-not-allowed border-2 border-gray-600/30"
                >
                  Stay The Same
                </button>
              </div>
              
              {/* Right Side - Join Purpose Boxing */}
              <div className="relative">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-2 mb-4">
                    <div className="w-3 h-3 bg-amber-500 rounded-full mr-3"></div>
                    <span className="text-amber-400 text-sm font-bold uppercase tracking-wider">TRANSFORM</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Train With Purpose</h3>
                  <p className="text-gray-300 leading-relaxed mb-8">
                    Join a faith-centered community dedicated to building physical strength, 
                    mental resilience, and character through professional boxing training.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/10 backdrop-blur-sm border border-amber-400/30 rounded-2xl p-8 mb-8">
                  <ul className="space-y-4">
                    <li className="flex items-start text-gray-200">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>Build incredible strength and endurance</span>
                    </li>
                    <li className="flex items-start text-gray-200">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>Develop unshakeable confidence and discipline</span>
                    </li>
                    <li className="flex items-start text-gray-200">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>Master professional boxing techniques</span>
                    </li>
                    <li className="flex items-start text-gray-200">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>Join a supportive, faith-centered community</span>
                    </li>
                    <li className="flex items-start text-gray-200">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-4 mt-0.5 flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>Transform your mind, body, and spirit</span>
                    </li>
                  </ul>
                </div>
                
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-amber-500/30 transform hover:-translate-y-1 border-2 border-amber-400/30"
                >
                  Start Your Transformation →
                </button>
              </div>
            </div>
            
            {/* VS Badge */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 hidden lg:block">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                <span className="text-white font-black text-xl">VS</span>
              </div>
            </div>
          </div>
          
          {/* Success Stories Teaser */}
          <div className="text-center mt-20">
            <div className="inline-flex items-center bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/40 rounded-full px-6 py-3 mb-6">
              <Trophy className="w-5 h-5 text-green-400 mr-3" />
              <span className="text-green-400 font-bold uppercase tracking-wider text-sm">THE REAL WORLD WINS</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Members Are Winning</h3>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Join 100+ members who chose transformation over stagnation and are living their best lives.
            </p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative z-20">
          <div className="text-center mb-20">
            <div className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">MEMBERSHIP OPTIONS</div>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white tracking-tight">Choose Your Investment</h2>
            <div className="w-20 h-1 bg-amber-400 mx-auto mb-10"></div>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">Flexible options to fit your schedule and budget</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Payment Information Card */}
            <div className="group relative bg-gray-900/50 backdrop-blur-sm border-2 border-amber-400/30 rounded-3xl overflow-hidden hover:shadow-xl hover:border-amber-400/60 transition-all duration-200 transform hover:-translate-y-1" style={{ minHeight: '500px' }}>
              <div className="p-12">
                <h3 className="text-2xl font-bold mb-4 text-center text-white">PAYMENT OPTIONS</h3>
                <p className="text-center mb-8 text-gray-300">Flexible payment methods to fit your needs</p>
                
                {/* Walk-In Payment Section */}
                <div className="mb-8 p-6 bg-amber-500/10 rounded-2xl border border-amber-400/30">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">Walk-In Payment</h4>
                      <p className="text-gray-300 text-sm">Visit us in person</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-gray-200">
                    <p className="font-semibold">📍 33 N Mission St, Wenatchee, WA</p>
                    <p className="text-sm">💳 Cash, Card, or Check Accepted</p>
                    <p className="text-sm">🕒 Pay during business hours</p>
                  </div>
                </div>
                
                {/* Phone Payment Section */}
                <div className="mb-8 p-6 bg-amber-500/10 rounded-2xl border border-amber-400/30">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg">Call for Options</h4>
                      <p className="text-gray-300 text-sm">Discuss payment plans</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-gray-200">
                    <a 
                      href="tel:+15096702454" 
                      className="font-bold text-xl hover:text-amber-400 transition-colors duration-200 block"
                    >
                      📞 (509) 670-2454
                    </a>
                    <p className="text-sm">💬 Flexible payment arrangements</p>
                    <p className="text-sm">🤝 Work with your budget</p>
                  </div>
                </div>
                
                {/* Additional Benefits */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center text-gray-200">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span className="text-sm">Multiple payment methods accepted</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span className="text-sm">Flexible payment plans available</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span className="text-sm">No hidden fees or charges</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span className="text-sm">Personal consultation available</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-5 px-10 rounded-full transition-all duration-300 text-sm tracking-wider shadow-xl transform hover:-translate-y-0.5 border-2 border-amber-400/30" 
                  style={{ minHeight: '60px' }}
                >
                  CONTACT US
                </button>
              </div>
            </div>
            
            {membershipTiers.map((tier, index) => (
              <div key={index} className={`group relative rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 ${tier.popular ? 'bg-gradient-to-br from-amber-500 to-amber-600 border-2 border-amber-400 scale-105 shadow-xl' : 'bg-gray-900/50 backdrop-blur-sm border-2 border-amber-400/30 hover:border-amber-400/60'}`} style={{ minHeight: '500px' }}>
                {tier.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-white text-amber-600 text-center py-4 text-sm font-black tracking-wider shadow-lg z-10">
                    ⭐ MOST POPULAR ⭐
                  </div>
                )}
                <div className={`p-12 ${tier.popular ? 'pt-20' : ''}`}>
                  <h3 className={`text-2xl font-bold mb-4 text-center ${tier.popular ? 'text-white' : 'text-white'}`}>{tier.name}</h3>
                  <p className={`text-center mb-8 ${tier.popular ? 'text-white/90' : 'text-gray-300'}`}>{tier.description}</p>
                  <div className="text-center mb-10">
                    <span className={`text-6xl font-black ${tier.popular ? 'text-white' : 'text-amber-400'}`}>{tier.price}</span>
                    <span className={`text-xl ${tier.popular ? 'text-white/90' : 'text-gray-300'}`}>{tier.period}</span>
                  </div>
                  <ul className="space-y-4 mb-10">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className={`flex items-center ${tier.popular ? 'text-white' : 'text-gray-200'}`}>
                        <CheckCircle className={`w-5 h-5 mr-4 flex-shrink-0 ${tier.popular ? 'text-white' : 'text-amber-400'}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => tier.name === 'DROP-IN CLASS' ? scrollToSection('contact') : handlePhoneCall('+15096702454')}
                    className={`w-full font-bold py-5 px-10 rounded-full transition-all duration-300 text-sm tracking-wider shadow-xl transform hover:-translate-y-0.5 ${tier.popular ? 'bg-white text-amber-600 hover:bg-gray-100 border-2 border-white' : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-2 border-amber-400/30'}`} 
                    style={{ minHeight: '60px' }}
                  >
                    JOIN NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
          </div>
          
          {/* Payment Information */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border-2 border-amber-400/30 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-6">Ready to Get Started?</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-amber-400" />
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">Walk-In Payment</h4>
                  <p className="text-gray-300 mb-2">Visit us at our gym location</p>
                  <p className="text-amber-400 font-semibold">33 N Mission St, Wenatchee, WA</p>
                  <p className="text-gray-400 text-sm mt-2">Pay in person with cash, card, or check</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-amber-400" />
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">Call for Payment Options</h4>
                  <p className="text-gray-300 mb-2">Discuss flexible payment plans</p>
                  <a 
                    href="tel:+15096702454" 
                    className="text-amber-400 font-bold text-xl hover:text-amber-300 transition-colors duration-200"
                  >
                    (509) 670-2454
                  </a>
                  <p className="text-gray-400 text-sm mt-2">Multiple payment options available</p>
                </div>
              </div>
              <div className="mt-8 p-4 bg-amber-500/10 rounded-lg border border-amber-400/20">
                <p className="text-gray-200 font-semibold text-center">
                  No contracts required • Flexible scheduling • All skill levels welcome
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section id="coaches" className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-amber-400 font-semibold tracking-wider mb-4">OUR COACHING TEAM</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Your Coaches</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Expert trainers dedicated to helping you achieve your boxing goals through professional instruction, 
              personalized attention, and unwavering support in your fitness journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Coach Emerson */}
            <div className="bg-white text-black rounded-3xl p-10 border-4 border-amber-400 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="text-center">
                <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="w-12 h-12 text-amber-600" />
                </div>
                <h3 className="text-3xl font-bold text-amber-600 mb-2">Coach Emerson</h3>
                <p className="text-xl font-semibold text-gray-700 mb-4">Head Coach & Founder</p>
                <p className="text-lg text-gray-600 mb-6">Men's & Youth Boxing Specialist</p>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Specializes In:</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Boxing Fundamentals & Technique</li>
                    <li>• Advanced Training Programs</li>
                    <li>• Youth Development & Mentorship</li>
                    <li>• Competitive Boxing Preparation</li>
                  </ul>
                </div>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center justify-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-amber-600" />
                    <span>33 N Mission St, Wenatchee, WA</span>
                  </div>
                  <div className="flex items-center justify-center text-gray-600">
                    <Phone className="w-5 h-5 mr-3 text-amber-600" />
                    <span>+1 (509) 470-2099</span>
                  </div>
                </div>
                
                <div className="bg-amber-50 rounded-xl p-6">
                  <div className="text-6xl text-amber-400 mb-4">"</div>
                  <p className="text-lg font-medium text-amber-700 italic mb-2">"NEVER GIVE UP!"</p>
                  <p className="text-gray-600">Emerson's philosophy on training and life</p>
                </div>
              </div>
            </div>
            
            {/* Coach Erica */}
            <div className="bg-white text-black rounded-3xl p-10 border-4 border-amber-400 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="text-center">
                <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="w-12 h-12 text-amber-600" />
                </div>
                <h3 className="text-3xl font-bold text-amber-600 mb-2">Coach Erica</h3>
                <p className="text-xl font-semibold text-gray-700 mb-4">Women's Boxing Coach</p>
                <p className="text-lg text-gray-600 mb-6">Empowering Women Through Boxing</p>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Specializes In:</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Women's Boxing Techniques</li>
                    <li>• Self-Defense & Confidence Building</li>
                    <li>• Fitness Boxing & Conditioning</li>
                    <li>• Supportive Training Environment</li>
                  </ul>
                </div>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center justify-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-amber-600" />
                    <span>33 N Mission St, Wenatchee, WA</span>
                  </div>
                  <div className="flex items-center justify-center text-gray-600">
                    <Phone className="w-5 h-5 mr-3 text-amber-600" />
                    <span>+1 (509) 470-2099</span>
                  </div>
                </div>
                
                <div className="bg-amber-50 rounded-xl p-6">
                  <div className="text-6xl text-amber-400 mb-4">"</div>
                  <p className="text-lg font-medium text-amber-700 italic mb-2">"STRENGTH THROUGH SISTERHOOD!"</p>
                  <p className="text-gray-600">Erica's approach to women's empowerment</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16">
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Both coaches are committed to creating a supportive, professional environment where every member 
              can learn proper technique, build confidence, and achieve their personal fitness goals through the art of boxing.
            </p>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600/20 rounded-full mb-6">
              <Calendar className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-sm font-bold text-amber-400 tracking-widest mb-4 uppercase">Schedule</h2>
            <h3 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Weekly Classes
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Find the perfect time to train with purpose and grow in faith
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 relative z-10">
            {[
              {
                day: 'Monday',
                classes: [
                  { time: '5:30 PM – 6:30 PM', name: 'Intro to Boxing' },
                  { time: '6:30 PM – 7:30 PM', name: 'Competition Team' }
                ]
              },
              {
                day: 'Tuesday',
                classes: [
                  { time: '5:30 PM – 6:30 PM', name: 'Youth Boxing Program' },
                  { time: '6:30 PM – 7:30 PM', name: "Women's Boxing" }
                ]
              },
              {
                day: 'Wednesday',
                classes: [
                  { time: '5:30 PM – 6:30 PM', name: 'Intro to Boxing' },
                  { time: '6:30 PM – 7:30 PM', name: 'Competition Team' }
                ]
              },
              {
                day: 'Thursday',
                classes: [
                  { time: '5:30 PM – 6:30 PM', name: 'Youth Boxing Program' },
                  { time: '6:30 PM – 7:30 PM', name: "Women's Boxing" }
                ]
              }
            ].map((schedule, index) => (
              <div 
                key={index} 
                className="group bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-sm text-black rounded-3xl p-8 border-2 border-amber-400/30 hover:border-amber-400 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-400/20 relative overflow-hidden"
              >
                {/* Card glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-12 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-amber-600 mb-6 text-center">
                    {schedule.day}
                  </h4>
                  
                  <div className="space-y-6">
                    {schedule.classes.map((cls, clsIndex) => (
                      <div key={clsIndex} className="group/class hover:bg-amber-50/50 rounded-xl p-4 transition-all duration-300 border border-transparent hover:border-amber-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-2 h-2 bg-amber-500 rounded-full group-hover/class:scale-125 transition-transform duration-300" />
                          <div className="font-bold text-amber-700 text-sm tracking-wide">{cls.time}</div>
                        </div>
                        <div className="text-gray-800 font-medium ml-5">{cls.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              {
                day: 'Friday',
                classes: [
                  { time: 'By Appointment', name: 'Private Training' }
                ]
              },
              {
                day: 'Saturday',
                classes: [
                  { time: 'By Appointment', name: 'Private Training' },
                  { time: '10:00 AM – 12:00 PM', name: 'Open Gym (Members)' }
                ]
              },
              {
                day: 'Sunday',
                classes: [
                  { time: 'Closed', name: 'Free Rest Day' }
                ]
              }
            ].map((schedule, index) => (
              <div 
                key={index} 
                className="group bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-sm text-black rounded-3xl p-8 border-2 border-amber-400/30 hover:border-amber-400 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-400/20 relative overflow-hidden"
              >
                {/* Card glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-12 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-amber-600 mb-6 text-center">
                    {schedule.day}
                  </h4>
                  
                  <div className="space-y-6">
                    {schedule.classes.map((cls, clsIndex) => (
                      <div key={clsIndex} className="group/class hover:bg-amber-50/50 rounded-xl p-4 transition-all duration-300 border border-transparent hover:border-amber-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-2 h-2 bg-amber-500 rounded-full group-hover/class:scale-125 transition-transform duration-300" />
                          <div className="font-bold text-amber-700 text-sm tracking-wide">{cls.time}</div>
                        </div>
                        <div className="text-gray-800 font-medium ml-5">{cls.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4">STILL THINKING?</div>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white tracking-tight">Frequently Asked Questions</h2>
            <div className="w-20 h-1 bg-amber-400 mx-auto mb-10"></div>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "Is boxing training suitable for beginners?",
                answer: "Absolutely! Our Intro to Boxing program is specifically designed for beginners. We provide all equipment and teach fundamental techniques in a supportive, faith-centered environment. No prior experience is necessary."
              },
              {
                question: "Do I need to be in shape to start training?",
                answer: "Not at all! Boxing training will help you get in shape. Our programs accommodate all fitness levels, and our coaches will work with you to build strength, endurance, and technique at your own pace."
              },
              {
                question: "What makes Purpose Boxing Club different?",
                answer: "We're a community-focused boxing gym in Wenatchee that combines professional instruction with character development. We create an environment where you develop both physical strength and mental resilience."
              },
              {
                question: "What should I bring to my first class?",
                answer: "Just bring yourself, comfortable workout clothes, athletic shoes, and a water bottle. We provide all boxing equipment including gloves, hand wraps, and training gear for beginners."
              },
              {
                question: "Are there programs specifically for women?",
                answer: "Yes! We offer Women's Boxing classes on Tuesdays and Thursdays from 6:30-7:30 PM. These classes provide a supportive community environment focused on empowerment, fitness, and self-defense."
              },
              {
                question: "Can my child participate in boxing programs?",
                answer: "Absolutely! Our Youth Boxing Program (ages 8-17) meets Tuesdays and Thursdays from 5:30-6:30 PM. We focus on character building, life skills, and positive mentorship alongside boxing fundamentals."
              },
              {
                question: "Do you offer private training sessions?",
                answer: "Yes! Private training is available for $35/session for members and $50/session for non-members. These one-on-one sessions include customized training plans and personal coaching guidance."
              },
              {
                question: "Still have questions?",
                answer: "We'd love to hear from you! Call us at (509) 670-2454 or email purposeboxing@outlook.com. You can also visit us at 33 N Mission St, Wenatchee, WA for a tour."
              }
            ].map((faq, index) => (
              <div key={index} className="group">
                <details className="bg-gray-900/50 backdrop-blur-sm border border-amber-400/20 rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:border-amber-400/60 hover:bg-gray-900/70 will-change-auto">
                  <summary className="flex items-center justify-between w-full p-8 text-left cursor-pointer text-white hover:text-amber-400 transition-colors duration-300 ease-in-out text-lg font-semibold">
                    <span className="pr-8">{faq.question}</span>
                    <div className="flex-shrink-0 w-8 h-8 border-2 border-amber-400/60 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out group-hover:border-amber-400 group-hover:bg-amber-400/10 will-change-transform">
                      <div className="text-amber-400 text-xl font-bold transform transition-transform duration-300 ease-in-out group-open:rotate-45">+</div>
                    </div>
                  </summary>
                  <div className="px-8 pb-8 text-gray-300 leading-relaxed">
                    <div className="h-px bg-amber-400/20 mb-6"></div>
                    {faq.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-500 to-amber-600 rounded-full px-8 py-4 shadow-xl hover:shadow-amber-500/30 transition-all duration-200 transform hover:-translate-y-0.5">
              <div className="text-white mr-3">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <button 
                onClick={() => scrollToSection('programs')}
                className="text-white font-bold text-lg hover:text-amber-200 transition-colors duration-200"
              >
                Access 4+ boxing training methods
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white py-24 border-t border-amber-400/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to start your journey? Reach out to us today
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-4 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white">PURPOSE BOXING CLUB</h3>
                  <div className="text-sm text-gray-400 font-medium">Emerson and Erica Penado</div>
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <button 
                  onClick={() => window.open('https://maps.google.com/?q=33+N+Mission+St,+Wenatchee,+WA', '_blank')}
                  className="flex items-center text-gray-300 hover:text-amber-400 transition-colors duration-300 ease-in-out group w-full text-left"
                >
                  <MapPin size={20} className="mr-4 text-amber-400 group-hover:scale-110 transition-transform duration-300 will-change-transform" />
                  <span>33 N Mission St, Wenatchee, WA</span>
                </button>
                <button 
                  onClick={() => handlePhoneCall('+15096702454')}
                  className="flex items-center text-gray-300 hover:text-amber-400 transition-colors duration-300 ease-in-out group w-full text-left"
                >
                  <Phone size={20} className="mr-4 text-amber-400 group-hover:scale-110 transition-transform duration-300 will-change-transform" />
                  <span>(509) 670-2454</span>
                </button>
              </div>
              
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/purposeboxingclub/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-400 transition-colors duration-200 flex items-center space-x-2"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram size={24} />
                  <span className="text-sm">@purposeboxingclub</span>
                </a>
                <a 
                  href="https://www.facebook.com/profile.php?id=61571852235060" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                  aria-label="Follow us on Facebook - Purpose Boxing Club"
                >
                  <Facebook size={24} />
                </a>
                
                {/* TikTok */}
                <a 
                  href="https://www.tiktok.com/@purpose.boxing.cl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-600 transition-colors duration-300"
                  aria-label="Follow us on TikTok"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04 0z"/>
                  </svg>
                </a>
                
                {/* Snapchat */}
                <a 
                  href="https://www.snapchat.com/add/purposeboxing?sender_web_id=ef6ceb2c-9c49-4e15-a070-a82d7efe374f&device_type=desktop&is_copy_url=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 transition-colors duration-200 flex items-center space-x-2 group"
                  aria-label="Follow us on Snapchat"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                  <span className="font-medium">@purposeboxing</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;