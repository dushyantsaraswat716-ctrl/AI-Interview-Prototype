import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Brain,
  Mic,
  FileText,
  BarChart3,
  Shield,
  Zap,
  Users,
  Star,
  ArrowRight,
  Play,
  CheckCircle2,
  Sparkles,
  Rocket,
  Target,
} from 'lucide-react';
import { FloatingParticles } from '../components/common/FloatingParticles';
import { PageTransition, AnimatedSection } from '../components/common/PageTransition';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Questions',
    description: 'Advanced AI generates tailored interview questions based on your role and experience level.',
    color: '#6366f1',
  },
  {
    icon: Mic,
    title: 'Voice & Text Input',
    description: 'Choose your preferred input method. Speak naturally or type your responses.',
    color: '#06b6d4',
  },
  {
    icon: FileText,
    title: 'Resume Analysis',
    description: 'Upload your resume and get personalized interview preparation based on your background.',
    color: '#10b981',
  },
  {
    icon: BarChart3,
    title: 'Detailed Analytics',
    description: 'Get comprehensive feedback on technical skills, communication, and areas for improvement.',
    color: '#f59e0b',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data is encrypted and never shared. Practice with complete confidence.',
    color: '#f43f5e',
  },
  {
    icon: Zap,
    title: 'Instant Feedback',
    description: 'Receive real-time insights and actionable recommendations to enhance your performance.',
    color: '#8b5cf6',
  },
];

const stats = [
  { value: '50K+', label: 'Active Users', icon: Users },
  { value: '95%', label: 'Success Rate', icon: Target },
  { value: '1M+', label: 'Interviews Conducted', icon: Rocket },
  { value: '4.9/5', label: 'User Rating', icon: Star },
];

const testimonials = [
  {
    name: 'Surbhi shingh',
    role: 'Software Engineer at Google',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    content: 'InterviewAI helped me land my dream job. The AI feedback was incredibly detailed and actionable.',
    gradient: 'from-primary-500 to-secondary-500',
  },
  {
    name: 'riya sharma',
    role: 'Product Manager at Meta',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    content: 'The voice interview feature is a game-changer. It felt like a real interview experience.',
    gradient: 'from-cyan-500 to-emerald-500',
  },
  {
    name: 'priya rathore',
    role: 'Senior Designer at Apple',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    content: 'I improved my communication score by 40% in just two weeks. Highly recommended!',
    gradient: 'from-amber-500 to-rose-500',
  },
];

export function LandingPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-dark-1000 overflow-hidden relative">
        <FloatingParticles />

        {/* Navigation */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="fixed top-0 left-0 right-0 z-50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <Link to="/" className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ rotate: 180, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 flex items-center justify-center shadow-glow-sm"
                >
                  <Brain className="w-6 h-6 text-white" />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
                </motion.div>
                <span className="text-xl font-display font-bold gradient-text">InterviewAI</span>
              </Link>

              <div className="flex items-center gap-6">
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-ghost"
                  >
                    Sign In
                  </motion.button>
                </Link>
                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                  >
                    <span>Get Started</span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center relative z-10">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-inner mb-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </motion.div>
                <span className="text-sm font-medium text-white/80">Powered by Advanced AI Technology</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-8"
              >
                <span className="text-white">Master Your </span>
                <br className="hidden sm:block" />
                <span className="gradient-text">Interview Skills</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
              >
                Practice interviews with our advanced AI. Get real-time feedback, detailed analytics,
                and personalized recommendations to ace your next interview.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
              >
                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary text-lg px-10 py-4 flex items-center gap-3"
                  >
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center gap-3 text-lg"
                >
                  <Play className="w-5 h-5" />
                  <span>Watch Demo</span>
                </motion.button>
              </motion.div>

              {/* Hero Visual */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative max-w-5xl mx-auto"
              >
                <div className="glass-card p-3">
                  <div className="relative bg-dark-1000/90 rounded-[20px] overflow-hidden">
                    {/* Dashboard Preview */}
                    <div className="aspect-video bg-gradient-to-br from-dark-900/50 via-primary-500/5 to-secondary-500/5 flex items-center justify-center">
                      <div className="text-center p-8">
                        <motion.div
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0],
                          }}
                          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                          className="w-32 h-32 mx-auto rounded-3xl bg-gradient-to-br from-primary-500 via-secondary-500 to-cyan-500 flex items-center justify-center mb-8 shadow-glow-lg"
                        >
                          <Brain className="w-16 h-16 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-display font-bold text-white mb-2">Interactive Dashboard</h3>
                        <p className="text-white/40">Experience AI-powered interview preparation</p>
                      </div>
                    </div>
                    {/* Glow Effects */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl" />
                  </div>
                </div>
                {/* Frame Glow */}
                <div className="absolute -inset-px bg-gradient-to-r from-primary-500/30 via-secondary-500/30 to-cyan-500/30 rounded-[25px] blur-xl -z-10 opacity-60" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <AnimatedSection>
          <section className="py-16 px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-5xl mx-auto">
              <div className="glass-card p-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="text-center"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1, y: -5 }}
                          className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center"
                        >
                          <Icon className="w-6 h-6 text-primary-400" />
                        </motion.div>
                        <div className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-1">
                          {stat.value}
                        </div>
                        <div className="text-sm text-white/40">{stat.label}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection>
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-inner mb-6"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-white/70">Powerful Features</span>
                </motion.div>
                <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
                  Everything You Need to{' '}
                  <span className="gradient-text">Succeed</span>
                </h2>
                <p className="text-lg text-white/40 max-w-2xl mx-auto">
                  Our comprehensive platform provides all the tools and insights you need to
                  prepare for interviews and land your dream job.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -8 }}
                      className="glass-card-hover p-8 group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                          boxShadow: `0 8px 30px ${feature.color}30`,
                        }}
                      >
                        <Icon className="w-7 h-7" style={{ color: feature.color }} />
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-white/50 leading-relaxed">{feature.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Testimonials Section */}
        <AnimatedSection>
          <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
            <div className="max-w-6xl mx-auto relative">
              <div className="text-center mb-16">
                <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
                  Loved by <span className="gradient-text">Thousands</span>
                </h2>
                <p className="text-lg text-white/40">See what our users have to say</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="glass-card-hover p-8 relative overflow-hidden group"
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r opacity-50 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${
                          testimonial.gradient.includes('primary') ? '#6366f1' :
                          testimonial.gradient.includes('cyan') ? '#06b6d4' : '#f59e0b'
                        }, transparent)`,
                      }}
                    />
                    <div className="flex items-center gap-4 mb-6">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full ring-2 ring-white/10"
                      />
                      <div>
                        <h4 className="font-semibold text-white">{testimonial.name}</h4>
                        <p className="text-sm text-white/40">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-white/60 leading-relaxed">{testimonial.content}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* CTA Section */}
        <AnimatedSection>
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="gradient-border p-px rounded-3xl">
                <div className="glass-card p-12 sm:p-16 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10" />
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 mb-8 shadow-glow-md"
                    >
                      <Rocket className="w-8 h-8 text-white" />
                    </motion.div>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
                      Ready to Ace Your Next Interview?
                    </h2>
                    <p className="text-lg text-white/50 mb-10 max-w-lg mx-auto">
                      Join thousands of professionals who have improved their interview skills.
                    </p>
                    <Link to="/register">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary text-lg px-12 py-4"
                      >
                        <span>Get Started for Free</span>
                        <ArrowRight className="w-5 h-5 ml-3 inline" />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Footer */}
        <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-white/40">2024 InterviewAI. All rights reserved.</span>
            </div>
            <div className="flex gap-8 text-sm text-white/40">
              <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms</Link>
              <Link to="#" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}
