import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  TrendingUp,
  MessageSquare,
  Target,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Download,
  Share2,
  RotateCcw,
  Star,
  Zap,
  Award,
  Calendar,
  Clock,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { CircularProgress } from '../components/common/CircularProgress';
import { Progress } from '../components/common/Progress';
import { AnimatedSection } from '../components/common/PageTransition';
import { useInterview } from '../context/InterviewContext';
import { analyzeInterview, getRoleLabel, getTypeLabel, formatDuration, getScoreLabel } from '../utils/analysis';
import { getQuestionById } from '../data/questionBank';

export function ResultsPage() {
  const { sessionId } = useParams();
  const { currentSession, history } = useInterview();

  // Find the session to display
  const session = useMemo(() => {
    if (sessionId) {
      return history.sessions.find((s) => s.id === sessionId);
    }
    return currentSession?.completed ? currentSession : history.sessions[0];
  }, [sessionId, currentSession, history.sessions]);

  // Generate analysis
  const analysis = useMemo(() => {
    if (!session || !session.completed) return null;
    return analyzeInterview(session);
  }, [session]);

  if (!session || !session.completed || !analysis) {
    return (
      <DashboardLayout>
        <div className="page-container max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="glass-card p-12 text-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-20 h-20 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-6"
              >
                <Target className="w-10 h-10 text-primary-400/50" />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-white mb-3">No Results Available</h2>
              <p className="text-white/50 mb-6">
                Complete an interview session to see your detailed results here.
              </p>
              <Link to="/interview/setup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="btn-primary px-8 py-4"
                >
                  <Zap className="w-5 h-5 mr-2 inline" />
                  <span>Start Interview</span>
                </motion.button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </DashboardLayout>
    );
  }

  const overallScore = session.overallScore || 0;
  const technicalScore = session.technicalScore || 0;
  const communicationScore = session.communicationScore || 0;
  const duration = session.endTime && session.startTime
    ? formatDuration(
        Math.round(
          (new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 1000
        )
      )
    : 'N/A';

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 75) return 'primary';
    if (score >= 60) return 'warning';
    return 'error';
  };

  return (
    <DashboardLayout>
      <div className="page-container max-w-6xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center"
                >
                  <Award className="w-6 h-6 text-amber-400" />
                </motion.div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
                    Interview <span className="gradient-text">Results</span>
                  </h1>
                  <p className="text-white/40 text-sm">
                    {getRoleLabel(session.role)} - {getTypeLabel(session.type)}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </motion.button>
            </div>
          </div>
        </AnimatedSection>

        {/* Overall Score */}
        <AnimatedSection>
          <div className="glass-card-hover p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

            <div className="flex flex-col lg:flex-row items-center gap-8">
              {/* Score Circle */}
              <div className="flex-shrink-0 relative">
                <CircularProgress
                  value={overallScore}
                  size={180}
                  strokeWidth={14}
                  color={getScoreColor(overallScore)}
                  label={getScoreLabel(overallScore)}
                />
                {overallScore >= 85 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-glow-sm"
                  >
                    <Award className="w-5 h-5 text-white" />
                  </motion.div>
                )}
              </div>

              {/* Stats Grid */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                  { icon: Target, value: `${overallScore}%`, label: 'Overall Score', color: '#f59e0b' },
                  { icon: MessageSquare, value: session.answers.length, label: 'Questions', color: '#06b6d4' },
                  { icon: Clock, value: duration, label: 'Duration', color: '#10b981' },
                  { icon: Calendar, value: new Date(session.startTime).toLocaleDateString(), label: 'Date', color: '#8b5cf6' },
                ].map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="text-center p-5 rounded-2xl glass-inner border border-white/5 group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                        }}
                      >
                        <Icon className="w-5 h-5" style={{ color: stat.color }} />
                      </motion.div>
                      <p className="text-xl font-display font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-xs text-white/40">{stat.label}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Score Breakdown */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Scores */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary-400" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Score Breakdown</h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    className="p-5 rounded-2xl glass-inner border border-white/5"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-white/50">Technical Skills</span>
                      <span
                        className={`text-xl font-bold ${
                          technicalScore >= 90
                            ? 'text-emerald-400'
                            : technicalScore >= 75
                            ? 'text-primary-400'
                            : 'text-amber-400'
                        }`}
                      >
                        {technicalScore}%
                      </span>
                    </div>
                    <Progress value={technicalScore} size="sm" color={getScoreColor(technicalScore)} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    whileHover={{ x: 4 }}
                    className="p-5 rounded-2xl glass-inner border border-white/5"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-white/50">Communication</span>
                      <span
                        className={`text-xl font-bold ${
                          communicationScore >= 90
                            ? 'text-emerald-400'
                            : communicationScore >= 75
                            ? 'text-primary-400'
                            : 'text-amber-400'
                        }`}
                      >
                        {communicationScore}%
                      </span>
                    </div>
                    <Progress value={communicationScore} size="sm" color={getScoreColor(communicationScore)} />
                  </motion.div>
                </div>

                {/* Overall Assessment */}
                <div className="mt-6 p-4 rounded-xl bg-primary-500/10 border border-primary-500/20">
                  <p className="text-sm text-white/70">{analysis.overallAssessment}</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Question Breakdown */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Question Analysis</h2>
                </div>

                <div className="space-y-3">
                  {session.scores.map((score, index) => {
                    const question = getQuestionById(score.questionId);
                    return (
                      <motion.div
                        key={score.questionId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 4 }}
                        className="p-4 rounded-xl glass-inner border border-white/5"
                      >
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1">
                            <p className="text-sm text-white/80 font-medium">
                              {question?.question || 'Question'}
                            </p>
                            {question && (
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-white/30">{question.category}</span>
                                <span className="text-xs text-white/20">|</span>
                                <span className="text-xs text-white/30">{question.difficulty}</span>
                              </div>
                            )}
                          </div>
                          <span
                            className={`text-lg font-bold flex-shrink-0 ${
                              score.score >= 90
                                ? 'text-emerald-400'
                                : score.score >= 75
                                ? 'text-primary-400'
                                : 'text-amber-400'
                            }`}
                          >
                            {score.score}%
                          </span>
                        </div>
                        <p className="text-xs text-white/30 mt-2">{score.feedback}</p>

                        {/* Keywords */}
                        {score.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {score.keywords.map((keyword) => (
                              <span
                                key={keyword}
                                className={`px-2 py-0.5 text-xs rounded-full ${
                                  score.answeredKeywords.includes(keyword)
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-dark-700 text-white/30'
                                }`}
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Category Analysis */}
            {analysis.categoryAnalysis.length > 0 && (
              <AnimatedSection>
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-secondary-500/20 flex items-center justify-center">
                      <Target className="w-5 h-5 text-secondary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Category Performance</h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {analysis.categoryAnalysis.map((cat, index) => (
                      <motion.div
                        key={cat.category}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl glass-inner border border-white/5"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-white">{cat.category}</span>
                          <span
                            className={`text-lg font-bold ${
                              cat.score >= 80 ? 'text-emerald-400' : cat.score >= 60 ? 'text-amber-400' : 'text-rose-400'
                            }`}
                          >
                            {cat.score}%
                          </span>
                        </div>
                        <Progress value={cat.score} size="sm" color={getScoreColor(cat.score)} />
                        <div className="flex justify-between mt-2 text-xs text-white/30">
                          <span>{cat.questionCount} questions</span>
                          <span>Avg time: {formatDuration(cat.avgTime)}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            )}
          </div>

          {/* Insights Column */}
          <div className="space-y-6">
            {/* Strengths */}
            <AnimatedSection>
              <div className="glass-card-hover p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-500 to-emerald-500/0 rounded-full" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Strengths</h2>
                </div>
                <ul className="space-y-3">
                  {analysis.strengths.map((strength, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                      {strength}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Weaknesses */}
            <AnimatedSection>
              <div className="glass-card-hover p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-500 to-amber-500/0 rounded-full" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Areas to Improve</h2>
                </div>
                <ul className="space-y-3">
                  {analysis.weaknesses.map((weakness, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                      {weakness}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Recommendations */}
            <AnimatedSection>
              <div className="glass-card-hover p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-primary-500/0 rounded-full" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-primary-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Recommendations</h2>
                </div>
                <ul className="space-y-3">
                  {analysis.recommendations.map((rec, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/60"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                      {rec}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Improvement Tips */}
            <AnimatedSection>
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Tips</h3>
                <ul className="space-y-3">
                  {analysis.improvementTips.slice(0, 4).map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/50"
                    >
                      <Star className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      {tip}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Action Buttons */}
        <AnimatedSection>
          <div className="glass-card-hover p-6 mt-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Ready to improve?</h3>
                  <p className="text-sm text-white/40">Practice makes perfect. Start another session!</p>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Link to="/dashboard" className="flex-1 sm:flex-none">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary w-full flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Dashboard</span>
                  </motion.button>
                </Link>
                <Link to="/interview/setup" className="flex-1 sm:flex-none">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    <span>New Interview</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </DashboardLayout>
  );
}
