import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Award,
  Clock,
  FileText,
  MessageSquare,
  ChevronRight,
  Target,
  Zap,
  Crown,
  Flame,
  Activity,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { CircularProgress } from '../components/common/CircularProgress';
import { Progress } from '../components/common/Progress';
import { useAuth } from '../context/AuthContext';
import { useInterview } from '../context/InterviewContext';
import { AnimatedSection } from '../components/common/PageTransition';
import { getRoleLabel, getTypeLabel, formatDuration } from '../utils/analysis';

export function DashboardPage() {
  const { user } = useAuth();
  const { history } = useInterview();

  // Calculate stats from history
  const totalInterviews = history.sessions.length;
  const completedSessions = history.sessions.filter((s) => s.completed);
  const avgScore = completedSessions.length > 0
    ? Math.round(
        completedSessions.reduce((sum, s) => sum + (s.overallScore || 0), 0) /
          completedSessions.length
      )
    : 0;
  const totalPracticeTime = history.sessions.reduce((sum, s) => {
    if (s.endTime && s.startTime) {
      return sum + Math.round((new Date(s.endTime).getTime() - new Date(s.startTime).getTime()) / 1000);
    }
    return sum;
  }, 0);
  const practiceHours = (totalPracticeTime / 3600).toFixed(1);

  // Calculate streak (simplified)
  const recentSessions = history.sessions.slice(0, 7);
  const streak = recentSessions.length;

  const stats = [
    {
      label: 'Total Interviews',
      value: totalInterviews.toString(),
      change: totalInterviews > 0 ? `${completedSessions.length} completed` : 'No sessions yet',
      icon: MessageSquare,
      color: '#6366f1',
    },
    {
      label: 'Average Score',
      value: avgScore > 0 ? `${avgScore}%` : 'N/A',
      change: completedSessions.length > 0 ? 'Based on completed sessions' : 'Complete an interview',
      icon: TrendingUp,
      color: '#06b6d4',
    },
    {
      label: 'Practice Hours',
      value: practiceHours,
      change: totalPracticeTime > 0 ? `${Math.round(totalPracticeTime / 60)} total minutes` : 'Start practicing',
      icon: Clock,
      color: '#10b981',
    },
    {
      label: 'Day Streak',
      value: streak.toString(),
      change: streak > 0 ? 'Keep it up!' : 'Start your streak',
      icon: Award,
      color: '#f59e0b',
    },
  ];

  // Get last 4 interview sessions for display
  const recentInterviews = history.sessions.slice(0, 4).map((session) => ({
    id: session.id,
    role: getRoleLabel(session.role),
    type: getTypeLabel(session.type),
    score: session.overallScore || 0,
    completed: session.completed,
    date: session.startTime,
    duration: session.endTime && session.startTime
      ? formatDuration(
          Math.round(
            (new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 1000
          )
        )
      : 'In progress',
  }));

  return (
    <DashboardLayout>
      <div className="page-container space-y-8">
        {/* Welcome Header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-4"
              >
                {streak > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-inner">
                    <Flame className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-white/80">{streak} Day Streak!</span>
                  </div>
                )}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-inner">
                  <Crown className="w-4 h-4 text-primary-400" />
                  <span className="text-sm font-medium text-white/80">Pro Member</span>
                </div>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl sm:text-4xl font-display font-bold text-white mb-2"
              >
                Welcome back, <span className="gradient-text">{user?.name || 'User'}!</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-white/40"
              >
                {totalInterviews > 0
                  ? `You have completed ${completedSessions.length} interviews. Keep up the great work!`
                  : 'Ready to practice? Start your first interview session!'}
              </motion.p>
            </div>
            <Link to="/interview/setup">
              <motion.button
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-3 px-8 py-4"
              >
                <Zap className="w-5 h-5" />
                <span>Start New Interview</span>
              </motion.button>
            </Link>
          </div>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card-hover p-6 group relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 w-24 h-24 rounded-full blur-3xl transition-opacity opacity-30 group-hover:opacity-50"
                  style={{ background: stat.color }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                        boxShadow: `0 8px 30px ${stat.color}20`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </motion.div>
                    <span className="text-xs text-white/30 font-medium">{stat.change}</span>
                  </div>
                  <p className="text-3xl font-display font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Interviews */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Interview History</h2>
                  </div>
                  <Link
                    to="/results"
                    className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors"
                  >
                    View All <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                {recentInterviews.length > 0 ? (
                  <div className="space-y-4">
                    {recentInterviews.map((interview, index) => (
                      <motion.div
                        key={interview.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 8 }}
                        className="flex items-center justify-between p-4 rounded-2xl glass-inner border border-white/5 hover:border-white/10 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{
                              background: interview.completed
                                ? 'linear-gradient(135deg, #6366f120, #8b5cf610)'
                                : 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.1))',
                            }}
                          >
                            <MessageSquare
                              className="w-5 h-5"
                              style={{ color: interview.completed ? '#6366f1' : '#f59e0b' }}
                            />
                          </motion.div>
                          <div>
                            <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
                              {interview.role}
                            </h3>
                            <p className="text-sm text-white/40">
                              {interview.type} - {interview.duration}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="hidden sm:block text-right">
                            <p className="text-xs text-white/30">
                              {new Date(interview.date).toLocaleDateString()}
                            </p>
                          </div>
                          {interview.completed ? (
                            <div className="flex items-center gap-3">
                              <div className="w-16">
                                <Progress value={interview.score} size="sm" color="success" />
                              </div>
                              <span className="text-lg font-bold text-emerald-500">
                                {interview.score}%
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                              In Progress
                            </span>
                          )}
                          <Link to={`/results/${interview.id}`}>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-all"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </motion.button>
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-4"
                    >
                      <MessageSquare className="w-8 h-8 text-primary-400/50" />
                    </motion.div>
                    <p className="text-white/50 mb-2">No interviews yet</p>
                    <p className="text-sm text-white/30">
                      Start your first interview to see your progress here
                    </p>
                    <Link to="/interview/setup" className="inline-block mt-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="btn-primary text-sm px-6 py-3"
                      >
                        Start Interview
                      </motion.button>
                    </Link>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>

          {/* Profile & Progress */}
          <div className="space-y-6">
            {/* User Profile Card */}
            <AnimatedSection>
              <div className="glass-card-hover p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-500/20 via-secondary-500/10 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative">
                  <div className="text-center mb-6">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="relative inline-block"
                    >
                      <img
                        src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                        alt={user?.name}
                        className="w-24 h-24 rounded-full ring-4 ring-primary-500/30 ring-offset-4 ring-offset-dark-1000"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-dark-1000 flex items-center justify-center">
                        <Crown className="w-3 h-3 text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-lg font-semibold text-white mt-4">{user?.name}</h3>
                    <p className="text-sm text-white/40">{user?.email}</p>
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border border-primary-500/30">
                      <span className="text-xs font-semibold text-primary-400">PRO MEMBER</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/50">Level</span>
                      <span className="text-white font-medium">
                        {avgScore >= 85 ? 'Advanced' : avgScore >= 70 ? 'Intermediate' : 'Beginner'}
                      </span>
                    </div>
                    <Progress
                      value={avgScore || 0}
                      max={100}
                      label={avgScore >= 100 ? 'Max Level' : 'Progress'}
                      showLabel
                    />
                  </div>

                  <Link to="/resume" className="block mt-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full btn-secondary flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Update Resume</span>
                    </motion.button>
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            {/* Skill Distribution */}
            {completedSessions.length > 0 && (
              <AnimatedSection>
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Skill Distribution</h3>
                  <div className="flex items-center justify-around py-4">
                    <CircularProgress
                      value={Math.round(
                        completedSessions.reduce((sum, s) => sum + (s.technicalScore || 0), 0) /
                          completedSessions.length
                      )}
                      label="Technical"
                      color="primary"
                      size={100}
                    />
                    <CircularProgress
                      value={Math.round(
                        completedSessions.reduce((sum, s) => sum + (s.communicationScore || 0), 0) /
                          completedSessions.length
                      )}
                      label="Communication"
                      color="success"
                      size={100}
                    />
                  </div>
                </div>
              </AnimatedSection>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        {totalInterviews === 0 && (
          <AnimatedSection>
            <div className="glass-card-hover p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 mb-6"
              >
                <Target className="w-10 h-10 text-primary-400" />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-white mb-3">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/50 max-w-md mx-auto mb-6">
                Practice makes perfect. Take your first interview to get personalized feedback and track your progress.
              </p>
              <Link to="/interview/setup">
                <motion.button
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="btn-primary px-8 py-4"
                >
                  <Zap className="w-5 h-5 mr-2 inline" />
                  <span>Start Your First Interview</span>
                </motion.button>
              </Link>
            </div>
          </AnimatedSection>
        )}
      </div>
    </DashboardLayout>
  );
}
