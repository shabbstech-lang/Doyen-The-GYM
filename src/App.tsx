import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin,
  useMap
} from "@vis.gl/react-google-maps";
import { 
  Play, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle2, 
  Dumbbell, 
  Users, 
  TrendingUp, 
  Heart,
  Droplets,
  Timer,
  Zap,
  Calendar as CalendarIcon,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  User,
  Navigation,
  Facebook,
  Instagram,
  Twitter,
  Menu
} from "lucide-react";

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || "";
const hasValidKey = Boolean(API_KEY) && API_KEY !== "YOUR_API_KEY";

const GYM_LOCATION = { lat: 25.6111, lng: 85.1378 };

function MapComponent() {
  const map = useMap();

  return (
    <Map
      defaultCenter={GYM_LOCATION}
      defaultZoom={15}
      mapId="DOYEN_GYM_MAP"
      disableDefaultUI={true}
      zoomControl={true}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full grayscale-[0.5] contrast-[1.2] invert-[0.9] hue-rotate-[180deg]"
    >
      <AdvancedMarker position={GYM_LOCATION}>
        <Pin background="#e2ff00" glyphColor="#000" borderColor="#000" />
      </AdvancedMarker>
    </Map>
  );
}

const navLinks = [
  { name: "HOME", href: "#" },
  { name: "ABOUT", href: "#about" },
  { name: "SERVICE", href: "#services" },
  { name: "FACILITIES", href: "#facilities" },
  { name: "CONTACT", href: "#contact" }
];

const services = [
  "BODY BUILDING",
  "STRENGTH TRAINING",
  "MUSCLE ENDURANCE",
  "GENERAL FITNESS",
  "CARDIOVASCULAR",
  "INDOOR CYCLING"
];

const facilities = [
  { name: "Treadmills", icon: <TrendingUp className="w-6 h-6" /> },
  { name: "Indoor Cycling", icon: <Zap className="w-6 h-6" /> },
  { name: "Steppers", icon: <Timer className="w-6 h-6" /> },
  { name: "Rowing Machines", icon: <Heart className="w-6 h-6" /> },
  { name: "Locker Facility", icon: <Users className="w-6 h-6" /> },
  { name: "Shower", icon: <Droplets className="w-6 h-6" /> },
  { name: "Steam & Sauna", icon: <Zap className="w-6 h-6" /> },
  { name: "Diet Consulting", icon: <CheckCircle2 className="w-6 h-6" /> }
];

const trainers = [
  {
    name: "Amin Ali",
    specialization: "MASTER BODYBUILDER",
    bio: "IFBB Pro with 15+ years of experience in elite muscle hypertrophy and contest preparation for international stages.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "ANANYA RAJ",
    specialization: "PHYSIQUE & STRENGTH",
    bio: "Elite conditioning coach specialized in functional power and building high-definition, athletic physiques.",
    image: "/src/assets/images/regenerated_image_1778165550643.png"
  },
  {
    name: "ROHIT VERMA",
    specialization: "ELITE PERFORMANCE",
    bio: "Certified strength specialist focusing on explosive power and professional-grade muscle development.",
    image: "/src/assets/images/regenerated_image_1778165554239.png"
  }
];

function Counter({ value, suffix = "", label }: { value: number, suffix?: string, label: string }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useRef(false);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const updateCount = () => {
      start += increment;
      if (start < end) {
        setCount(Math.floor(start));
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isInView.current) {
        isInView.current = true;
        updateCount();
      }
    });

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={nodeRef} className="flex flex-col">
      <span className="text-3xl md:text-5xl font-black italic text-brand-lime leading-none mb-2">
        {count}{suffix}
      </span>
      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 italic max-w-[80px]">
        {label}
      </span>
    </div>
  );
}

const membershipPlans = [
  {
    tier: "BASIC",
    price: "₹1,500",
    period: "PER MONTH",
    features: [
      "Access to Gym Floor",
      "Standard Equipment",
      "Locker Facilities",
      "Lounge Access"
    ],
    recommended: false
  },
  {
    tier: "PREMIUM",
    price: "₹2,500",
    period: "PER MONTH",
    features: [
      "All Basic Features",
      "Steam & Sauna Access",
      "Group Classes",
      "Physio Screening",
      "Towel Service"
    ],
    recommended: true
  },
  {
    tier: "ELITE",
    price: "₹4,000",
    period: "PER MONTH",
    features: [
      "All Premium Features",
      "Personal Training (4/mo)",
      "Diet Consultation",
      "Priority Booking",
      "VIP Locker Room"
    ],
    recommended: false
  }
];

const testimonials = [
  { name: "RAHUL SHARMA", role: "MEMBER SINCE 2018", quote: "The energy here is unmatched. It's not just a gym; it's a family that pushes you to be your best every single day.", rating: 5 },
  { name: "PRIYA KUMARI", role: "FITNESS ENTHUSIAST", quote: "Professional training and world-class equipment. The personalized diet plans really helped me reach my goals faster.", rating: 5 },
  { name: "AMIT VERMA", role: "POWERLIFTER", quote: "Best strength training facility in Patna. The trainers know their science and the legacy of this place speaks for itself.", rating: 5 },
  { name: "SNEHA SINGH", role: "YOGA PRACTITIONER", quote: "I love the holistic approach at Doyen. The steam and sauna facilities are the perfect end to a heavy workout session.", rating: 5 },
  { name: "VIKAS RAJ", role: "MARATHON RUNNER", quote: "The cardio section is top-notch. Improved my endurance significantly under the guidance of the expert coaches.", rating: 4 },
  { name: "NEHA GUPTA", role: "WEIGHT LOSS JOURNEY", quote: "Lost 10kg in 3 months! The trainers are supportive and the atmosphere is incredibly motivating.", rating: 5 },
  { name: "SUMIT KUMAR", role: "MEMBER SINCE 2020", quote: "Doyen is hands down the best place to train in Fraser Road. Clean, professional, and very well equipped.", rating: 5 },
  { name: "ANJALI MEHTA", role: "DANCE INSTRUCTOR", quote: "Flexibility and mobility training at Doyen helped me improve my dance performance. Highly recommend!", rating: 5 },
  { name: "RAJESH KHANNA", role: "SENIOR MEMBER", quote: "Even at 55, I feel stronger than ever. The physio screening here is a lifesaver for older fitness enthusiasts.", rating: 5 },
  { name: "POOJA VERMA", role: "STUDENT", quote: "Best atmosphere for female gym-goers. Safe, respectful, and results-oriented training environment.", rating: 5 },
  { name: "MOHIT DAS", role: "CROSSFIT ATHLETE", quote: "The functional training zone is world-class. Great place for athletes who want to push their limits.", rating: 4 },
  { name: "DIVYA SINGH", role: "HR PROFESSIONAL", quote: "The 6:00 AM slots are perfect for working professionals. Very efficient and helps me start my day right.", rating: 5 },
  { name: "SAMEER AHMED", role: "TECHIE", quote: "Great equipment and even better crowd. Doyen has a legacy that you can feel the moment you walk in.", rating: 5 },
  { name: "ISHA TANEJA", role: "MEMBER", quote: "Diet consultations are very practical and easy to follow. No unrealistic expectations, just result-based plans.", rating: 5 },
  { name: "ABHISHEK JHA", role: "BODYBUILDER", quote: "Only place in Patna with authentic heavy lifting culture. If you want results, this is where you go.", rating: 5 },
  { name: "KAVITA RAY", role: "ENTREPRENEUR", quote: "The steam sessions are so relaxing. It's my daily stress-buster. Excellent facilities throughout.", rating: 5 },
  { name: "NITIN SINHA", role: "GOVERNMENT OFFICIAL", quote: "Discipline is key here. The trainers ensure you follow the right form to avoid any injuries. Top marks.", rating: 5 },
  { name: "SWATI KUMARI", role: "COLLEGE ATHLETE", quote: "Improved my vertical jump and speed significantly. The conditioning programs are scientific and effective.", rating: 5 },
  { name: "ASHOK YADAV", role: "MEMBER SINCE 1999", quote: "Been part of the Doyen legacy for decades. It has only gotten better with time while keeping its soul.", rating: 5 },
  { name: "SIMRAN KAUR", role: "FITNESS MODEL", quote: "Every session at Doyen feels like a step towards perfection. Best lighting and best equipment in town!", rating: 5 }
];

const faqs = [
  {
    question: "WHAT ARE THE GYM OPERATING HOURS?",
    answer: "We are open from 5:30 AM to 10:30 PM (Monday to Saturday) and 7:00 AM to 1:00 PM on Sundays."
  },
  {
    question: "DO YOU OFFER PERSONAL TRAINING FOR BEGINNERS?",
    answer: "Yes! Every new member gets an initial orientation. We have highly certified trainers who specialize in helping beginners build a strong foundation safely."
  },
  {
    question: "IS THERE A PARKING FACILITY AVAILABLE?",
    answer: "Yes, we have dedicated secure parking for both two-wheelers and four-wheelers for our members."
  },
  {
    question: "CAN I TRANSFER MY MEMBERSHIP TO SOMEONE ELSE?",
    answer: "Yes, membership transfers are allowed once during the tenure for an administrative fee. Please contact the front desk for details."
  },
  {
    question: "ARE CLASSES LIKE YOGA AND ZUMBA INCLUDED?",
    answer: "Group classes are included in our Premium and Elite membership plans. Basic members can join by paying a small per-session fee."
  }
];

export default function App() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    slotType: "",
    date: null as Date | null,
    time: "",
    name: "",
    address: "",
    mobile: ""
  });
  const [errors, setErrors] = useState({
    name: "",
    address: "",
    mobile: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // Parallax Logic
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  
  const facilitiesRef = useRef(null);
  const { scrollYProgress: facilitiesProgress } = useScroll({
    target: facilitiesRef,
    offset: ["start end", "end start"]
  });
  const facilitiesY = useTransform(facilitiesProgress, [0, 1], [-50, 50]);
  
  // Testimonial cycling state
  const [testimonialPageIndex, setTestimonialPageIndex] = useState(0);
  const testimonialsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);

  const handleNext = () => {
    setTestimonialPageIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setTestimonialPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 10000);
    return () => clearInterval(timer);
  }, [totalPages]);

  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === "name") {
      if (value.length < 3) error = "Name must be at least 3 characters";
      else if (!/^[a-zA-Z\s]*$/.test(value)) error = "Name can only contain letters";
    } else if (name === "address") {
      if (value.length < 5) error = "Please enter a valid address/locality";
    } else if (name === "mobile") {
      if (!/^[6-9]\d{9}$/.test(value)) error = "Enter a valid 10-digit mobile number";
    }
    setErrors(prev => ({ ...prev, [name]: error }));
    return error === "";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0, opacity: 1
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-lime selection:text-black">
      {/* Sticky Book a Call Button */}
      <motion.button
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        whileHover={{ x: -10 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] bg-brand-lime text-black py-6 px-3 rounded-l-2xl shadow-2xl flex flex-col items-center gap-4 group transition-all"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
        <span className="[writing-mode:vertical-lr] rotate-180 font-black uppercase tracking-[0.3em] text-[10px] italic">
          BOOK A CALL
        </span>
        <Phone className="w-4 h-4 group-hover:scale-125 transition-transform" />
      </motion.button>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 right-0 w-1/2 h-full bg-gradient-to-l from-zinc-900/50 to-transparent pointer-events-none z-0" />
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-brand-lime/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 glass-header px-4 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-lime flex items-center justify-center rounded-sm shrink-0">
            <span className="text-black font-black text-xl italic leading-none">D</span>
          </div>
          <span className="heading-italic text-lg md:text-2xl tracking-tighter truncate">
            DOYEN <span className="text-brand-lime">THE GYM</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-brand-lime transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:block relative bg-brand-lime hover:bg-white text-black px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all hover:shadow-[0_10px_25px_-5px_rgba(226,255,0,0.4)] group overflow-hidden"
          >
            <span className="relative z-10">JOIN THE LEGACY</span>
            <motion.div 
              initial={{ opacity: 0, x: 10, scale: 0 }}
              whileHover={{ opacity: 1, x: 0, scale: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#f24e1e] rounded-full shadow-[0_0_10px_#f24e1e] z-0"
            />
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-zinc-400 hover:text-brand-lime transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/95 z-[60] backdrop-blur-md"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="fixed top-0 right-0 w-[80%] max-w-sm h-full bg-zinc-950 z-[70] p-8 border-l border-zinc-800 flex flex-col pt-24"
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-6 right-6 p-2 text-zinc-400"
              >
                <X className="w-8 h-8" />
              </button>
              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="heading-italic text-3xl hover:text-brand-lime transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="mt-auto pt-10 border-t border-zinc-800">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full bg-brand-lime text-black py-4 rounded-sm heading-italic text-lg italic tracking-widest"
                >
                  START NOW
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden pt-20">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070" 
            alt="Elite Fitness Training"
            className="w-full h-full object-cover scale-110 brightness-50 md:brightness-75 grayscale-[0.3] object-top md:object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b md:bg-linear-to-r from-brand-dark via-brand-dark/60 md:via-brand-dark/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-transparent to-transparent md:hidden" />
        </motion.div>

        <div className="container mx-auto px-4 md:px-12 relative z-10 py-12 md:py-0">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 md:gap-16">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-3xl"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900/50 mb-6 md:mb-8">
                <span className="flex h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
                <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-300 italic">ESTABLISHED 1997 • PATNA'S PREMIER FITNESS</span>
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl heading-italic leading-[0.85] mb-6 md:mb-8"
              >
                UNLEASH <br />
                <span className="text-stroke-brand text-4xl sm:text-5xl md:text-7xl lg:text-9xl">GREATNESS</span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="text-zinc-400 text-base md:text-lg lg:text-xl font-light leading-relaxed mb-8 md:mb-12 max-w-lg"
              >
                Experience the perfect blend of traditional bodybuilding culture and modern sports science. Over two decades of creating champions in the heart of Patna.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mb-8 md:mb-12">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-brand-lime hover:bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-sm font-black uppercase tracking-widest text-xs md:text-sm transition-all hover:scale-105 italic text-center"
                >
                  START YOUR JOURNEY
                </button>
                <button 
                  onClick={() => setIsVideoModalOpen(true)}
                  aria-label="Watch Doyen Legacy video"
                  className="flex items-center justify-center gap-4 font-black uppercase text-xs md:text-sm tracking-widest group px-4 py-2"
                >
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-brand-lime group-hover:border-brand-lime group-hover:text-black transition-all">
                    <Play className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                  </div>
                  <span className="italic group-hover:text-brand-lime transition-colors">WATCH VIDEO</span>
                </button>
              </motion.div>

              <motion.div variants={itemVariants} className="grid grid-cols-3 gap-8 border-t border-zinc-800 pt-8">
                <Counter value={25} suffix="+" label="YEARS EXPERIENCE" />
                <Counter value={5000} suffix="+" label="MEMBERS TRAINED" />
                <Counter value={100} suffix="+" label="CHAMPIONSHIPS WON" />
              </motion.div>
            </motion.div>

            {/* Sidebar Stats */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-6 mb-12"
            >
              <div className="bg-zinc-900/80 border border-zinc-800 p-8 rounded-2xl w-64 md:w-72 shadow-2xl backdrop-blur-md">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-4xl heading-italic text-brand-lime">4.6</span>
                  <div className="flex gap-0.5 text-brand-lime">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                  </div>
                </div>
                <p className="text-xs font-bold text-zinc-300 uppercase tracking-widest italic">300+ Local Reviews</p>
                <p className="text-[10px] text-zinc-500 mt-2 font-medium uppercase tracking-wider">Trusted by Patliputra's elite since '97</p>
              </div>

              <div className="bg-zinc-900/80 border border-zinc-800 p-8 rounded-2xl w-64 md:w-72 backdrop-blur-md">
                <p className="text-[10px] font-bold text-brand-lime uppercase tracking-[0.2em] mb-4 italic">Live Schedule</p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Morning</span>
                    <span className="text-xs font-mono font-bold text-zinc-200">06:00 - 10:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Evening</span>
                    <span className="text-xs font-mono font-bold text-zinc-200">16:00 - 22:00</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-black/50 border-t border-zinc-900">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 relative">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Doyen Gym Heritage" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-lime flex flex-col items-center justify-center rounded-2xl z-20 shadow-[-20px_20px_40px_rgba(0,0,0,0.5)]">
                <span className="text-black font-black text-5xl italic leading-none">25+</span>
                <span className="text-black font-black text-[10px] uppercase tracking-widest mt-2">Years of Legacy</span>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h2 className="heading-italic text-brand-lime text-xl mb-6 tracking-[0.2em]">OUR STORY</h2>
              <h3 className="text-4xl md:text-7xl heading-italic mb-10 leading-tight">BUILT ON <br/> SWEAT & LEGACY</h3>
              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                  Established in 1997, <span className="text-white font-bold italic">DOYEN THE GYM</span> has been the heartbeat of Patna's fitness community for over two decades. What started as a local strength sanctuary in Fraser Road has evolved into a premier destination for those who demand excellence from themselves.
                </p>
                <p>
                  Our philosophy is simple: we blend the grit of traditional bodybuilding with the precision of modern sports science. We don't just provide equipment; we provide an environment where champions are forged and legacies are built.
                </p>
                <div className="pt-8 grid grid-cols-2 gap-8 border-t border-zinc-800">
                  <div>
                    <h4 className="text-white font-black italic text-xl mb-2">INTEGRITY</h4>
                    <p className="text-xs uppercase tracking-wider font-medium">Honest guidance from certified professionals who care about your form.</p>
                  </div>
                  <div>
                    <h4 className="text-white font-black italic text-xl mb-2">COMMUNITY</h4>
                    <p className="text-xs uppercase tracking-wider font-medium">A family of dedicated individuals pushing each other to greatness.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (Themed Pattern) */}
      <section id="services" className="py-24 border-t border-zinc-900">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
            {[
              { title: "Elite Training", desc: "Bodybuilding, Strength Training, Muscle Endurance, & Personalized Workout Plans." },
              { title: "Recovery", desc: "Luxury Steam Baths, Sauna, & Professional Physio Screening for peak performance." },
              { title: "Equipment", desc: "Treadmills, Indoor Cycling, Steppers, Rowing, & Advanced Weight Machines." },
              { title: "Nutrition", desc: "Personal Diet Consultation & Body Shaping guidance from certified experts." }
            ].map((service, idx) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 bg-zinc-900/30 border-l border-zinc-800 hover:border-brand-lime transition-all"
              >
                <h3 className="text-brand-lime heading-italic text-xl mb-4">{service.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium uppercase tracking-wide">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-24 border-t border-zinc-900 bg-zinc-950/50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="heading-italic text-brand-lime text-xl mb-4 tracking-[0.2em]">OUR LEADERSHIP</h2>
            <h3 className="text-4xl md:text-6xl heading-italic">THE ELITE <br className="md:hidden" /> COACHES</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, idx) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[500px] rounded-3xl overflow-hidden glass-card border-none"
              >
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 brightness-50 group-hover:brightness-75 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-brand-lime font-black italic uppercase text-[10px] tracking-[0.3em] mb-2 block">{trainer.specialization}</span>
                  <h4 className="heading-italic text-2xl mb-4">{trainer.name}</h4>
                  <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {trainer.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers Section */}
      <section id="pricing" className="py-32 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="heading-italic text-brand-lime text-xl mb-4 tracking-[0.2em]">MEMBERSHIP</h2>
            <h3 className="text-4xl md:text-6xl heading-italic">CHOOSE YOUR <br/> LEGACY PLAN</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipPlans.map((plan, idx) => (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-10 rounded-3xl overflow-hidden glass-card flex flex-col ${plan.recommended ? 'border-brand-lime shadow-[0_0_50px_-10px_rgba(226,255,0,0.2)]' : 'border-zinc-800'}`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-brand-lime text-black px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-bl-2xl">
                    RECOMMENDED
                  </div>
                )}
                
                <h4 className="heading-italic text-2xl mb-2">{plan.tier}</h4>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-5xl font-black italic">{plan.price}</span>
                  <span className="text-[10px] text-zinc-500 font-bold tracking-widest">{plan.period}</span>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-brand-lime shrink-0" />
                      <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider italic">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setIsModalOpen(true)}
                  className={`w-full py-5 rounded-xl font-black uppercase tracking-widest text-xs transition-all ${plan.recommended ? 'bg-brand-lime text-black hover:bg-white' : 'bg-zinc-900 text-white hover:bg-zinc-800'}`}
                >
                  GET STARTED
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 border-t border-zinc-900 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="heading-italic text-brand-lime text-xl mb-4 tracking-[0.2em]">TESTIMONIALS</h2>
              <h3 className="text-4xl md:text-6xl heading-italic">WHAT OUR <br/> MEMBERS SAY</h3>
            </div>
            <div className="flex flex-col md:items-end">
              <span className="text-4xl heading-italic text-brand-lime">4.6/5.0</span>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 italic mt-2">BASED ON 300+ INDEPENDENT REVIEWS</p>
            </div>
          </div>

          <div className="relative min-h-[450px] group">
            {/* Arrows */}
            <button 
              onClick={handlePrev}
              className="absolute left-[-20px] md:left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-brand-lime hover:border-brand-lime transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-[-20px] md:right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-brand-lime hover:border-brand-lime transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialPageIndex}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 100) handlePrev();
                  else if (info.offset.x < -100) handleNext();
                }}
                initial={{ rotateY: 90, opacity: 0, scale: 0.9 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: -90, opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ perspective: "1000px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {testimonials.slice(testimonialPageIndex * testimonialsPerPage, (testimonialPageIndex + 1) * testimonialsPerPage).map((t, idx) => (
                  <motion.div
                    key={t.name}
                    className="glass-card p-10 rounded-2xl flex flex-col justify-between border-zinc-800/50 hover:border-brand-lime/30 transition-colors"
                  >
                    <div>
                      <div className="flex gap-0.5 mb-6 text-brand-lime">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-current' : 'opacity-20'}`} />
                        ))}
                      </div>
                      <p className="text-lg text-zinc-200 font-medium leading-relaxed italic mb-8">
                        "{t.quote}"
                      </p>
                    </div>
                    <div>
                      <h4 className="font-black italic text-lg tracking-tighter text-brand-lime uppercase mb-1">{t.name}</h4>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">{t.role}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center gap-2 mt-12">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialPageIndex(i)}
                className={`h-1 transition-all duration-500 rounded-full ${testimonialPageIndex === i ? 'w-8 bg-brand-lime' : 'w-2 bg-zinc-800'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section with Carousel */}
      <section id="facilities" ref={facilitiesRef} className="py-32 bg-zinc-950 relative overflow-hidden">
        {/* Parallax Background Images */}
        <motion.div 
          style={{ y: facilitiesY }}
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        >
          <img 
            src="https://images.unsplash.com/photo-1540206276207-3af25c08abbb?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover grayscale"
            alt="Parallax background"
          />
        </motion.div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <h2 className="heading-italic text-brand-lime text-xl mb-4 tracking-[0.2em]">OUR KINGDOM</h2>
            <h3 className="text-4xl md:text-6xl heading-italic">WORLD-CLASS <br/> FACILITIES</h3>
          </div>

          <div className="relative group">
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 no-scrollbar pb-12">
              {facilities.map((facility, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="flex-none w-[280px] md:w-[320px] snap-center glass-card p-10 rounded-3xl border-zinc-800/50 group/card"
                >
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center mb-8 border border-zinc-800 group-hover/card:bg-brand-lime group-hover/card:text-black transition-all duration-500">
                    {facility.icon}
                  </div>
                  <h4 className="heading-italic text-2xl mb-4 group-hover/card:text-brand-lime transition-colors">
                    {facility.name}
                  </h4>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 italic">
                    Premium standard • Professional Grade
                  </p>
                </motion.div>
              ))}
            </div>
            
            {/* Scroll Indicator */}
            <div className="flex justify-center gap-1.5 mt-4">
              {facilities.map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-zinc-700 transition-colors" />
              ))}
            </div>
          </div>

          <div className="mt-24 flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/2">
              <h2 className="heading-italic text-brand-lime text-xl mb-6 tracking-[0.2em]">MINI FITNESS KINGDOM</h2>
              <h3 className="text-4xl md:text-6xl heading-italic mb-10 leading-tight">PREMIUM AT EVERY<br/>TOUCHPOINT</h3>
              <p className="text-zinc-400 text-lg mb-12 max-w-xl">
                From high-end resistance machines to our luxury recovery zone, every square inch of Doyen is designed for performance. We provide the tools; you provide the will.
              </p>
              
              <div className="flex items-center gap-8">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-black bg-zinc-800 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-white font-black italic tracking-tighter">500+ Members Active Today</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">In Fraser Road, Patna</p>
                </div>
              </div>
            </div>
            
            <div id="contact" className="lg:w-1/2 flex flex-col justify-center scroll-mt-24">
              <div className="group relative h-[300px] mb-8 rounded-3xl overflow-hidden border border-zinc-800 glass-card">
                {!hasValidKey ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <MapPin className="w-12 h-12 text-brand-lime mb-4 opacity-20" />
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 italic max-w-[200px]">
                      Add GOOGLE_MAPS_PLATFORM_KEY to secrets to enable the interactive map
                    </p>
                  </div>
                ) : (
                  <APIProvider apiKey={API_KEY} version="weekly">
                    <MapComponent />
                  </APIProvider>
                )}
                <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-black/80 backdrop-blur-md rounded-full border border-zinc-800">
                   <span className="text-[10px] font-black uppercase tracking-widest text-brand-lime italic">Our Location</span>
                </div>
              </div>

              <div className="glass-card p-12 rounded-3xl border-zinc-800">
                <h3 className="heading-italic text-3xl mb-8">Ready to join <br/> the legacy?</h3>
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4">
                    <MapPin className="w-5 h-5 text-brand-lime" />
                    <span className="text-sm font-bold uppercase tracking-wider text-zinc-400 italic">Fraser Road, Lodipur, Patna – 800001</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-brand-lime" />
                    <span className="text-sm font-bold uppercase tracking-wider text-zinc-400 italic">+91 9334080901 / 9835230786</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full bg-brand-lime text-black py-4 rounded-sm heading-italic tracking-widest text-base hover:bg-white transition-colors">
                  BOOK FREE TRIAL
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="heading-italic text-brand-lime text-xl mb-4 tracking-[0.2em]">KNOWLEDGE BASE</h2>
              <h3 className="text-4xl md:text-6xl heading-italic mb-8">FREQUENTLY ASKED <br/> QUESTIONS</h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] italic">Everything you need to know about the Doyen legacy.</p>
            </div>
            
            <div className="lg:w-2/3 space-y-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className={`glass-card rounded-2xl overflow-hidden border transition-all duration-500 ${openFaqIndex === idx ? 'border-brand-lime bg-zinc-900/50' : 'border-zinc-800'}`}
                >
                  <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full p-8 flex items-center justify-between text-left"
                  >
                    <span className="font-black italic text-lg tracking-tighter uppercase">{faq.question}</span>
                    <div className={`shrink-0 w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center transition-all ${openFaqIndex === idx ? 'bg-brand-lime border-brand-lime text-black' : 'text-zinc-500'}`}>
                      {openFaqIndex === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openFaqIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-8 pb-8 text-zinc-400 font-medium leading-relaxed italic text-lg">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Strip */}
      <footer className="h-auto md:h-24 bg-brand-lime text-black px-6 md:px-12 py-8 md:py-0 flex flex-col md:flex-row items-center justify-between shrink-0 font-sans">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-8 md:mb-0">
          <div className="flex items-center gap-3">
            <span className="font-black text-[10px] uppercase tracking-[0.3em] opacity-60">Location</span>
            <span className="text-xs font-black italic uppercase tracking-tighter">Fraser Road / Near ICICI Bank, Patna</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-black text-[10px] uppercase tracking-[0.3em] opacity-60">Support</span>
            <span className="text-xs font-black italic uppercase tracking-tighter">+91 9334080901</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 italic">Mon – Sat</span>
          <span className="hidden md:block h-6 w-[1px] bg-black/20"></span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-60 transition-opacity"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:opacity-60 transition-opacity"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:opacity-60 transition-opacity"><Twitter className="w-4 h-4" /></a>
          </div>
          <span className="hidden md:block h-6 w-[1px] bg-black/20"></span>
          <span className="text-xs font-black uppercase tracking-[0.5em] italic">Reach Your Peak</span>
        </div>
      </footer>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 group"
            >
              <button 
                onClick={() => setIsVideoModalOpen(false)}
                aria-label="Close video"
                className="absolute top-6 right-6 p-3 rounded-full bg-black/50 hover:bg-brand-lime hover:text-black transition-all z-30"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Dynamic Overlays */}
              <div className="absolute inset-x-0 bottom-0 p-8 z-10 bg-linear-to-t from-black via-black/40 to-transparent">
                 <h4 id="video-modal-title" className="heading-italic text-2xl text-brand-lime mb-2">DOYEN LEGACY</h4>
                 <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60">Training Champions since 1997 • Fraser Road, Patna</p>
              </div>

              {/* CRT Scanline Effect Overlay */}
              <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.15] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] transition-opacity group-hover:opacity-20" />

              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-man-training-hard-in-the-gym-23450-large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-y-auto max-h-[90vh] shadow-2xl no-scrollbar"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                aria-label="Close booking modal"
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors z-20"
              >
                <X className="w-6 h-6 text-zinc-400" />
              </button>

              <div className="p-8 md:p-12">
                {!isSuccess ? (
                  <>
                    <div className="mb-10 text-center">
                      <h2 id="booking-modal-title" className="heading-italic text-3xl md:text-5xl mb-2 text-brand-lime uppercase">BOOK YOUR SLOT</h2>
                      <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Step {bookingStep} of 4</p>
                    </div>

                    <div className="min-h-[400px] flex flex-col">
                      {bookingStep === 1 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }} 
                          animate={{ opacity: 1, x: 0 }} 
                          className="grid grid-cols-1 gap-4"
                        >
                          <p className="text-center text-zinc-400 font-bold uppercase text-xs tracking-widest mb-4">Choose your session type</p>
                          {[
                            "Facility Tour",
                            "Free Diet Consultation",
                            "Free Physio Consultation"
                          ].map((type) => (
                            <button
                              key={type}
                              onClick={() => {
                                setBookingData(prev => ({ ...prev, slotType: type }));
                                setBookingStep(2);
                              }}
                              className={`p-6 rounded-2xl border ${bookingData.slotType === type ? 'border-brand-lime bg-brand-lime/10' : 'border-zinc-800 hover:border-zinc-600'} transition-all text-left group`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-black italic uppercase tracking-tighter text-xl">{type}</span>
                                <ChevronRight className={`w-6 h-6 ${bookingData.slotType === type ? 'text-brand-lime' : 'text-zinc-700'}`} />
                              </div>
                              <p className="text-zinc-500 text-xs font-bold uppercase mt-1">15 MINUTE DURATION</p>
                            </button>
                          ))}
                        </motion.div>
                      )}

                      {bookingStep === 2 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }} 
                          animate={{ opacity: 1, x: 0 }}
                          className="flex flex-col h-full"
                        >
                          <div className="flex items-center justify-between mb-8">
                            <button onClick={() => setBookingStep(1)} className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                              <ChevronLeft className="w-5 h-5" />
                              <span className="text-[10px] font-black uppercase tracking-widest">BACK</span>
                            </button>
                            <span className="text-sm font-black italic uppercase tracking-tighter">Select Date</span>
                          </div>

                          <div className="grid grid-cols-7 gap-2 mb-8">
                            {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                              <div key={i} className="text-center text-[10px] font-black text-brand-lime/40 mb-2">{day}</div>
                            ))}
                            {[...Array(30)].map((_, i) => {
                              const d = new Date();
                              d.setDate(d.getDate() + i);
                              const isSelected = bookingData.date?.toDateString() === d.toDateString();
                              const isSunday = d.getDay() === 0;
                              
                              return (
                                <button
                                  key={i}
                                  disabled={isSunday}
                                  onClick={() => {
                                    setBookingData(prev => ({ ...prev, date: d }));
                                    setBookingStep(3);
                                  }}
                                  className={`aspect-square flex items-center justify-center rounded-xl text-xs font-bold transition-all ${
                                    isSunday ? 'opacity-20 cursor-not-allowed' : 
                                    isSelected ? 'bg-brand-lime text-black' : 'bg-zinc-900 border border-zinc-800 hover:border-brand-lime text-zinc-300'
                                  }`}
                                >
                                  {d.getDate()}
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-center text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Sunday we're charging up for the week!</p>
                        </motion.div>
                      )}

                      {bookingStep === 3 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }} 
                          animate={{ opacity: 1, x: 0 }}
                          className="flex flex-col h-full"
                        >
                          <div className="flex items-center justify-between mb-8">
                            <button onClick={() => setBookingStep(2)} className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                              <ChevronLeft className="w-5 h-5" />
                              <span className="text-[10px] font-black uppercase tracking-widest">BACK</span>
                            </button>
                            <span className="text-sm font-black italic uppercase tracking-tighter">Select Time</span>
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            {[
                              "06:15 AM", "07:30 AM", "08:45 AM", "09:30 AM",
                              "04:15 PM", "05:30 PM", "06:45 PM", "07:30 PM", "08:15 PM", "09:00 PM"
                            ].map((time) => (
                              <button
                                key={time}
                                onClick={() => {
                                  setBookingData(prev => ({ ...prev, time }));
                                  setBookingStep(4);
                                }}
                                className={`py-4 rounded-xl text-xs font-bold border transition-all ${
                                  bookingData.time === time ? 'border-brand-lime bg-brand-lime/10 text-brand-lime' : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {bookingStep === 4 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 20 }} 
                          animate={{ opacity: 1, x: 0 }}
                          className="flex flex-col h-full"
                        >
                          <div className="flex items-center justify-between mb-8">
                            <button onClick={() => setBookingStep(3)} className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                              <ChevronLeft className="w-5 h-5" />
                              <span className="text-[10px] font-black uppercase tracking-widest">BACK</span>
                            </button>
                            <span className="text-sm font-black italic uppercase tracking-tighter">Your Details</span>
                          </div>

                          <form onSubmit={async (e) => {
                            e.preventDefault();
                            const isNameValid = validateField("name", bookingData.name);
                            const isAddressValid = validateField("address", bookingData.address);
                            const isMobileValid = validateField("mobile", bookingData.mobile);

                            if (!isNameValid || !isAddressValid || !isMobileValid) return;

                            setIsSubmitting(true);
                            try {
                              const response = await fetch("/api/book", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  ...bookingData,
                                  date: bookingData.date?.toLocaleDateString()
                                })
                              });
                              if (response.ok) {
                                setIsSuccess(true);
                              }
                            } catch (err) {
                              console.error(err);
                            } finally {
                              setIsSubmitting(false);
                            }
                          }} className="space-y-4">
                            <div className="space-y-1">
                              <div className={`relative group ${errors.name ? 'ring-1 ring-red-500 rounded-xl' : ''}`}>
                                <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.name ? 'text-red-500' : 'text-zinc-600 group-focus-within:text-brand-lime'}`}>
                                  <User className="w-5 h-5" />
                                </div>
                                <input 
                                  required
                                  type="text" 
                                  placeholder="YOUR FULL NAME"
                                  value={bookingData.name}
                                  onChange={(e) => {
                                    setBookingData(prev => ({ ...prev, name: e.target.value }));
                                    validateField("name", e.target.value);
                                  }}
                                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-hidden focus:border-brand-lime transition-all"
                                />
                              </div>
                              {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase pl-4">{errors.name}</p>}
                            </div>

                            <div className="space-y-1">
                              <div className={`relative group ${errors.address ? 'ring-1 ring-red-500 rounded-xl' : ''}`}>
                                <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.address ? 'text-red-500' : 'text-zinc-600 group-focus-within:text-brand-lime'}`}>
                                  <Navigation className="w-5 h-5" />
                                </div>
                                <input 
                                  required
                                  type="text" 
                                  placeholder="YOUR ADDRESS / LOCALITY"
                                  value={bookingData.address}
                                  onChange={(e) => {
                                    setBookingData(prev => ({ ...prev, address: e.target.value }));
                                    validateField("address", e.target.value);
                                  }}
                                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-hidden focus:border-brand-lime transition-all"
                                />
                              </div>
                              {errors.address && <p className="text-[10px] text-red-500 font-bold uppercase pl-4">{errors.address}</p>}
                            </div>

                            <div className="space-y-1">
                              <div className={`relative group ${errors.mobile ? 'ring-1 ring-red-500 rounded-xl' : ''}`}>
                                <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.mobile ? 'text-red-500' : 'text-zinc-600 group-focus-within:text-brand-lime'}`}>
                                  <Phone className="w-5 h-5" />
                                </div>
                                <input 
                                  required
                                  type="tel" 
                                  placeholder="MOBILE NUMBER"
                                  value={bookingData.mobile}
                                  onChange={(e) => {
                                    setBookingData(prev => ({ ...prev, mobile: e.target.value }));
                                    validateField("mobile", e.target.value);
                                  }}
                                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-hidden focus:border-brand-lime transition-all"
                                />
                              </div>
                              {errors.mobile && <p className="text-[10px] text-red-500 font-bold uppercase pl-4">{errors.mobile}</p>}
                            </div>

                            <button 
                              disabled={isSubmitting || Object.values(errors).some(e => e !== "")}
                              className="w-full bg-brand-lime text-black py-5 rounded-xl heading-italic tracking-widest text-lg mt-6 hover:bg-white transition-all disabled:opacity-50"
                            >
                              {isSubmitting ? "PROCESSING..." : "CONFIRM BOOKING"}
                            </button>
                          </form>
                        </motion.div>
                      )}
                    </div>
                  </>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-brand-lime rounded-full flex items-center justify-center mb-8">
                      <CheckCircle2 className="w-10 h-10 text-black" />
                    </div>
                    <h2 className="heading-italic text-5xl mb-4 text-brand-lime uppercase">SUCCESS!</h2>
                    <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs max-w-sm leading-relaxed mb-10">
                      Your appointment for {bookingData.slotType} has been requested. We'll contact you shortly to confirm!
                    </p>
                    <button 
                      onClick={() => {
                        setIsModalOpen(false);
                        setIsSuccess(false);
                        setBookingStep(1);
                        setBookingData({ slotType: "", date: null, time: "", name: "", address: "", mobile: "" });
                      }}
                      className="bg-zinc-900 border border-zinc-800 px-10 py-4 rounded-full text-xs font-black uppercase tracking-widest hover:border-brand-lime transition-colors"
                    >
                      CLOSE
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
