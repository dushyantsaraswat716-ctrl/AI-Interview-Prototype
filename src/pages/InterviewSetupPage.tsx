import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Clock,
  Code,
  Users,
  MessageSquare,
  Brain,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Target,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { PageTransition, AnimatedSection } from '../components/common/PageTransition';
import { useInterview } from '../context/InterviewContext';
import { Role, Experience, InterviewType } from '../data/questionBank';

const roles: { id: Role; label: string; icon: typeof Code; color: string }[] = [
  { id: 'frontend', label: 'Frontend Developer', icon: Code, color: '#6366f1' },
  { id: 'backend', label: 'Backend Developer', icon: Briefcase, color: '#8b5cf6' },
  { id: 'fullstack', label: 'Full Stack Developer', icon: Zap, color: '#06b6d4' },
  { id: 'pm', label: 'Product Manager', icon: Users, color: '#10b981' },
  { id: 'designer', label: 'UX/UI Designer', icon: Briefcase, color: '#f59e0b' },
  { id: 'data', label: 'Data Scientist', icon: Brain, color: '#f43f5e' },
];

const experiences: { id: Experience; label: string; years: string; description: string }[] = [
  { id: 'entry', label: 'Entry Level', years: '0-1 years', description: 'Just starting out' },
  { id: 'junior', label: 'Junior', years: '1-3 years', description: 'Building foundation' },
  { id: 'mid', label: 'Mid Level', years: '3-5 years', description: 'Solid experience' },
  { id: 'senior', label: 'Senior', years: '5+ years', description: 'Expert level' },
  { id: 'lead', label: 'Tech Lead', years: '7+ years', description: 'Leadership role' },
];

const interviewTypes: { id: InterviewType; label: string; description: string; icon: typeof Code; duration: string; color: string }[] = [
  {
    id: 'technical',
    label: 'Technical Interview',
    description: 'Coding challenges and technical questions',
    icon: Code,
    duration: '45-60 min',
    color: '#6366f1',
  },
  {
    id: 'behavioral',
    label: 'Behavioral Interview',
    description: 'STAR method and soft skills',
    icon: MessageSquare,
    duration: '30-45 min',
    color: '#10b981',
  },
  {
    id: 'mixed',
    label: 'Mixed Interview',
    description: 'Technical + behavioral questions',
    icon: Brain,
    duration: '60-75 min',
    color: '#8b5cf6',
  },
];

export function InterviewSetupPage() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedType, setSelectedType] = useState<InterviewType | null>(null);
  const navigate = useNavigate();
  const { startInterview, clearCurrentSession } = useInterview();

  const isFormValid = selectedRole && selectedExperience && selectedType;
  const progressStep = [selectedRole, selectedExperience, selectedType].filter(Boolean).length;

  const handleStartInterview = () => {
    if (isFormValid) {
      clearCurrentSession();
      startInterview(selectedRole, selectedExperience, selectedType);
      navigate('/interview/room');
    }
  };

  return (
    <DashboardLayout>
      <PageTransition>
        <div className="page-container max-w-5xl mx-auto">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center mb-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 mb-6"
              >
                <Target className="w-8 h-8 text-primary-400" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
                Configure Your <span className="gradient-text">Interview</span>
              </h1>
              <p className="text-white/40 max-w-lg mx-auto">
                Select your preferences to get personalized interview questions
              </p>

              {/* Progress Steps */}
              <div className="flex items-center justify-center gap-3 mt-6">
                {[1, 2, 3].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        progressStep >= step
                          ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow-sm'
                          : 'bg-dark-800 text-white/30 border border-white/10'
                      }`}
                    >
                      {progressStep >= step ? <CheckCircle2 className="w-4 h-4" /> : step}
                    </motion.div>
                    {step < 3 && (
                      <div
                        className={`w-12 h-0.5 mx-1 ${
                          progressStep > step ? 'bg-primary-500' : 'bg-dark-700'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {/* Role Selection */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    animate={{ rotate: selectedRole ? 360 : 0 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      selectedRole
                        ? 'bg-gradient-to-br from-primary-500 to-secondary-500 shadow-glow-sm'
                        : 'bg-primary-500/20'
                    }`}
                  >
                    <Briefcase className={`w-5 h-5 ${selectedRole ? 'text-white' : 'text-primary-400'}`} />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Select Your Role</h2>
                    <p className="text-sm text-white/40">Choose the position you are preparing for</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {roles.map((role, index) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;
                    return (
                      <motion.button
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-5 rounded-2xl border transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border-primary-500/40 shadow-glow-sm'
                            : 'bg-dark-800/30 border-white/5 hover:border-white/15 hover:bg-dark-800/50'
                        }`}
                      >
                        <motion.div
                          whileHover={{ rotate: 10 }}
                          className={`w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center ${
                            isSelected ? 'bg-gradient-to-br from-primary-500 to-secondary-500' : 'bg-dark-700/50'
                          }`}
                          style={isSelected ? undefined : { boxShadow: `0 0 20px ${role.color}20` }}
                        >
                          <Icon
                            className={`w-5 h-5 ${isSelected ? 'text-white' : ''}`}
                            style={isSelected ? undefined : { color: role.color }}
                          />
                        </motion.div>
                        <p className={`text-xs font-medium ${isSelected ? 'text-primary-400' : 'text-white/60'}`}>
                          {role.label}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Experience Level */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    animate={{ rotate: selectedExperience ? 360 : 0 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      selectedExperience
                        ? 'bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-glow-sm'
                        : 'bg-cyan-500/20'
                    }`}
                  >
                    <Clock className={`w-5 h-5 ${selectedExperience ? 'text-white' : 'text-cyan-400'}`} />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Experience Level</h2>
                    <p className="text-sm text-white/40">Select your current experience level</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {experiences.map((exp, index) => {
                    const isSelected = selectedExperience === exp.id;
                    return (
                      <motion.button
                        key={exp.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedExperience(exp.id)}
                        className={`p-5 rounded-2xl border text-left transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border-cyan-500/40 shadow-glow-sm'
                            : 'bg-dark-800/30 border-white/5 hover:border-white/15 hover:bg-dark-800/50'
                        }`}
                      >
                        <p className={`text-sm font-semibold mb-1 ${isSelected ? 'text-cyan-400' : 'text-white'}`}>
                          {exp.label}
                        </p>
                        <p className="text-xs text-white/50 mb-2">{exp.years}</p>
                        <p className="text-xs text-white/30">{exp.description}</p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Interview Type */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    animate={{ rotate: selectedType ? 360 : 0 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      selectedType
                        ? 'bg-gradient-to-br from-secondary-500 to-primary-500 shadow-glow-sm'
                        : 'bg-secondary-500/20'
                    }`}
                  >
                    <MessageSquare className={`w-5 h-5 ${selectedType ? 'text-white' : 'text-secondary-400'}`} />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Interview Type</h2>
                    <p className="text-sm text-white/40">Choose the interview format</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  {interviewTypes.map((type, index) => {
                    const Icon = type.icon;
                    const isSelected = selectedType === type.id;
                    return (
                      <motion.button
                        key={type.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -6, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedType(type.id)}
                        className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                          isSelected
                            ? 'bg-gradient-to-br from-secondary-500/20 to-primary-500/20 border-secondary-500/40 shadow-glow-sm'
                            : 'bg-dark-800/30 border-white/5 hover:border-white/15 hover:bg-dark-800/50'
                        }`}
                      >
                        <motion.div
                          whileHover={{ rotate: 10 }}
                          className={`w-14 h-14 rounded-xl mb-4 flex items-center justify-center ${
                            isSelected
                              ? 'bg-gradient-to-br from-secondary-500 to-primary-500'
                              : 'bg-dark-700/50'
                          }`}
                          style={isSelected ? undefined : { boxShadow: `0 0 20px ${type.color}20` }}
                        >
                          <Icon
                            className={`w-7 h-7 ${isSelected ? 'text-white' : ''}`}
                            style={isSelected ? undefined : { color: type.color }}
                          />
                        </motion.div>
                        <p className={`font-semibold mb-2 ${isSelected ? 'text-secondary-400' : 'text-white'}`}>
                          {type.label}
                        </p>
                        <p className="text-sm text-white/40 mb-3">{type.description}</p>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-white/30" />
                          <span className="text-xs text-white/30">{type.duration}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Summary & Start */}
            <AnimatedSection>
              <div className="glass-card-hover p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center"
                  >
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Ready to Begin</h2>
                    <p className="text-sm text-white/40">Review your selections and start practicing</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  {[
                    {
                      label: 'Role',
                      value: selectedRole ? roles.find((r) => r.id === selectedRole)?.label : 'Not selected',
                      valid: !!selectedRole,
                    },
                    {
                      label: 'Experience',
                      value: selectedExperience
                        ? experiences.find((e) => e.id === selectedExperience)?.label
                        : 'Not selected',
                      valid: !!selectedExperience,
                    },
                    {
                      label: 'Type',
                      value: selectedType ? interviewTypes.find((t) => t.id === selectedType)?.label : 'Not selected',
                      valid: !!selectedType,
                    },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl glass-inner border border-white/5">
                      <div className="flex items-center gap-2 mb-2">
                        {item.valid ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-white/20" />
                        )}
                        <span className="text-sm text-white/40">{item.label}</span>
                      </div>
                      <p className={`font-medium ${item.valid ? 'text-white' : 'text-white/30'}`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={isFormValid ? { scale: 1.02, y: -4 } : undefined}
                  whileTap={isFormValid ? { scale: 0.98 } : undefined}
                  onClick={handleStartInterview}
                  disabled={!isFormValid}
                  className="w-full btn-primary flex items-center justify-center gap-3 py-5 text-lg disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Zap className="w-5 h-5" />
                  <span>Start Interview</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                {!isFormValid && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-sm text-white/30 mt-4"
                  >
                    Complete all selections above to start your interview session
                  </motion.p>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </PageTransition>
    </DashboardLayout>
  );
}
