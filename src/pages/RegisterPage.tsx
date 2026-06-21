import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Brain, Mail, Lock, User, ArrowRight, CheckCircle2, Sparkles, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FloatingParticles } from '../components/common/FloatingParticles';
import { PageTransition } from '../components/common/PageTransition';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const passwordStrength = () => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const getPasswordStrengthLabel = () => {
    const strength = passwordStrength();
    if (strength === 0) return { label: '', color: '' };
    if (strength === 1) return { label: 'Weak', color: 'text-rose-400' };
    if (strength === 2) return { label: 'Fair', color: 'text-amber-400' };
    if (strength === 3) return { label: 'Good', color: 'text-cyan-400' };
    return { label: 'Strong', color: 'text-emerald-400' };
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!name) {
      newErrors.name = 'Name is required';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const success = await register(name, email, password);
    setLoading(false);

    if (success) {
      navigate('/dashboard');
    } else {
      setErrors({ email: 'Registration failed. Please try again.' });
    }
  };

  const strengthInfo = getPasswordStrengthLabel();

  return (
    <PageTransition>
      <div className="min-h-screen bg-dark-1000 flex items-center justify-center px-4 py-12 relative">
        <FloatingParticles />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="w-full max-w-md relative z-10"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center gap-3 mb-10">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 flex items-center justify-center shadow-glow-sm"
            >
              <Brain className="w-7 h-7 text-white" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
            </motion.div>
            <span className="text-2xl font-display font-bold gradient-text">InterviewAI</span>
          </Link>

          {/* Form Card */}
          <div className="gradient-border rounded-3xl">
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 mb-4"
                >
                  <Sparkles className="w-8 h-8 text-emerald-400" />
                </motion.div>
                <h1 className="text-2xl font-display font-bold text-white mb-2">Create Account</h1>
                <p className="text-white/40">Start your interview preparation journey</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Input
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors.name}
                    icon={<User className="w-5 h-5" />}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                    icon={<Mail className="w-5 h-5" />}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div>
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={errors.password}
                      icon={<Lock className="w-5 h-5" />}
                    />
                    {password && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3"
                      >
                        <div className="flex gap-1.5 mb-2">
                          {[1, 2, 3, 4].map((level) => (
                            <div
                              key={level}
                              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                passwordStrength() >= level
                                  ? level === 1
                                    ? 'bg-rose-500'
                                    : level === 2
                                    ? 'bg-amber-500'
                                    : level === 3
                                    ? 'bg-cyan-500'
                                    : 'bg-emerald-500'
                                  : 'bg-dark-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className={`text-xs font-medium ${strengthInfo.color}`}>
                          {strengthInfo.label}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    error={errors.confirmPassword}
                    icon={<Lock className="w-5 h-5" />}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-2"
                >
                  <label className="flex items-start gap-3 text-sm text-white/50 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 rounded border-primary-500/30 text-primary-500 focus:ring-primary-500/20 bg-dark-900/50"
                    />
                    <span className="group-hover:text-white/70 transition-colors">
                      I agree to the{' '}
                      <Link to="#" className="text-primary-400 hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="#" className="text-primary-400 hover:underline">Privacy Policy</Link>
                    </span>
                  </label>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <Button
                    type="submit"
                    variant="primary"
                    loading={loading}
                    icon={<ArrowRight className="w-5 h-5" />}
                    iconPosition="right"
                    className="w-full"
                  >
                    <span>Create Account</span>
                  </Button>
                </motion.div>
              </form>

              <div className="mt-8 pt-8 border-t border-white/5 text-center">
                <p className="text-white/40">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/30"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Free trial included</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary-500" />
              <span>No credit card required</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
