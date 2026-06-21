import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Brain,
  Send,
  Mic,
  MicOff,
  Clock,
  AlertCircle,
  CheckCircle2,
  Square,
  Loader2,
  X,
  Zap,
} from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Progress } from '../components/common/Progress';
import { AnimatedSection } from '../components/common/PageTransition';
import { useInterview } from '../context/InterviewContext';
import { getRoleLabel, getTypeLabel } from '../utils/analysis';

export function InterviewRoomPage() {
  const {
    currentSession,
    submitAnswer,
    getCurrentQuestion,
    progressToNextQuestion,
    completeInterview,
  } = useInterview();
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [isThinking, setIsThinking] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentQuestionIndex, isThinking]);

  // Check if session exists
  useEffect(() => {
    if (!currentSession) {
      navigate('/interview/setup');
    }
  }, [currentSession, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = getCurrentQuestion();
  const totalQuestions = currentSession?.questions.length || 5;

  const handleSubmitAnswer = async () => {
    if (!inputValue.trim() || !currentQuestion) return;

    // Calculate time spent on this question
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);

    // Submit the answer
    submitAnswer(currentQuestion.id, inputValue, timeSpent);
    setInputValue('');
    setIsThinking(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsThinking(false);

    // Check if there are more questions
    if (currentQuestionIndex + 1 >= totalQuestions) {
      // Interview complete
      completeInterview();
      setInterviewComplete(true);
    } else {
      // Move to next question
      progressToNextQuestion();
      setCurrentQuestionIndex((prev) => prev + 1);
      setQuestionStartTime(Date.now());
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setInputValue('This is a simulated voice input transcript from the user speaking their answer aloud.');
        setIsRecording(false);
      }, 2500);
    }
  };

  const handleEndInterview = () => {
    if (currentSession && currentSession.answers.length > 0) {
      completeInterview();
    }
    navigate('/results');
  };

  if (!currentSession) return null;

  return (
    <DashboardLayout>
      <div className="page-container max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 flex items-center justify-center shadow-glow-md"
              >
                <Brain className="w-7 h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl font-display font-bold text-white">AI Interview Session</h1>
                <p className="text-white/40 text-sm">
                  {getRoleLabel(currentSession.role)} - {getTypeLabel(currentSession.type)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Timer */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl glass-inner border border-white/10">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Clock className="w-5 h-5 text-primary-400" />
                </motion.div>
                <span className="text-2xl font-mono font-bold text-white">{formatTime(timeElapsed)}</span>
              </div>

              {/* End Interview */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEndInterview}
                className="px-5 py-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition-all flex items-center gap-2"
              >
                <Square className="w-4 h-4" />
                End Interview
              </motion.button>
            </div>
          </div>
        </AnimatedSection>

        {/* Progress */}
        <AnimatedSection>
          <div className="glass-card p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-white/50">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </span>
              <span className="text-sm font-medium text-primary-400">
                {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}% Complete
              </span>
            </div>
            <Progress value={currentQuestionIndex + 1} max={totalQuestions} size="md" color="primary" />
            <div className="flex gap-1 mt-3">
              {Array.from({ length: totalQuestions }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex-1 h-2 rounded-full transition-all ${
                    index < currentQuestionIndex
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                      : index === currentQuestionIndex
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 shadow-glow-sm'
                      : 'bg-white/5'
                  }`}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Question Panel */}
          <AnimatedSection>
            <div className="glass-card-hover p-6 h-full relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Current Question</h3>
              </div>

              {currentQuestion ? (
                <>
                  <div className="p-5 rounded-2xl glass-inner border border-white/5 mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="badge-primary">{currentQuestion.type.charAt(0).toUpperCase() + currentQuestion.type.slice(1)}</span>
                      <span
                        className={`badge ${
                          currentQuestion.difficulty === 'Easy'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : currentQuestion.difficulty === 'Medium'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {currentQuestion.difficulty}
                      </span>
                      <span className="text-xs text-white/30 ml-auto">{currentQuestion.category}</span>
                    </div>
                    <p className="text-white leading-relaxed">{currentQuestion.question}</p>
                    {currentQuestion.followUp && (
                      <p className="mt-3 text-sm text-white/40 italic">
                        Follow-up: {currentQuestion.followUp}
                      </p>
                    )}
                  </div>

                  {/* Tips */}
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-medium text-amber-400">Tips</span>
                    </div>
                    <ul className="text-sm text-white/60 space-y-1">
                      <li>Take your time to think before answering</li>
                      <li>Be specific with your examples</li>
                      <li>Structure your response clearly</li>
                      {currentQuestion.keywords.length > 0 && (
                        <li>Consider mentioning: {currentQuestion.keywords.slice(0, 3).join(', ')}</li>
                      )}
                    </ul>
                  </div>

                  {/* Keywords hint */}
                  {currentQuestion.keywords.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentQuestion.keywords.slice(0, 5).map((keyword) => (
                        <span
                          key={keyword}
                          className="px-2 py-1 text-xs rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-white/40">Loading next question...</p>
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="glass-card flex flex-col h-[600px] overflow-hidden">
                {/* Chat Header */}
                <div className="p-4 border-b border-white/5 flex items-center gap-4">
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center"
                    >
                      <Brain className="w-6 h-6 text-white" />
                    </motion.div>
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-dark-1000" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">AI Interviewer</h3>
                    <p className="text-xs text-emerald-400">Always ready</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Welcome Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="glass-inner border border-white/5 rounded-2xl rounded-bl-none p-4 max-w-[85%]">
                      <p className="text-white/80">
                        Welcome to your {getTypeLabel(currentSession.type).toLowerCase()}!
                        I will be asking you {totalQuestions} questions. Let's begin!
                      </p>
                      <p className="text-xs text-white/30 mt-2">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>

                  {/* Current Question */}
                  {currentQuestion && !interviewComplete && (
                    <motion.div
                      key={currentQuestion.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="glass-inner border border-white/5 rounded-2xl rounded-bl-none p-4 max-w-[85%]">
                        <p className="text-white/80 whitespace-pre-wrap">{currentQuestion.question}</p>
                        <p className="text-xs text-white/30 mt-2">
                          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* User Answered */}
                  {currentSession.answers.slice(-1).map((answer) => (
                    <motion.div
                      key={answer.questionId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end"
                    >
                      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl rounded-br-none p-4 max-w-[85%]">
                        <p className="text-white">{answer.answer}</p>
                        <p className="text-xs text-white/60 mt-2">
                          {answer.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Thinking */}
                  {isThinking && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="glass-inner border border-white/5 rounded-2xl rounded-bl-none p-4">
                        <div className="flex gap-1.5">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ y: [0, -8, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                              className="w-2.5 h-2.5 bg-primary-400 rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Interview Complete */}
                  {interviewComplete && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="glass-inner border border-emerald-500/20 rounded-2xl rounded-bl-none p-4 max-w-[85%]">
                        <p className="text-emerald-400 font-medium mb-2">Interview Complete!</p>
                        <p className="text-white/60">
                          Thank you for completing the interview! Your responses have been recorded and analyzed.
                        </p>
                        <p className="text-xs text-white/30 mt-2">
                          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/5">
                  {interviewComplete && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 flex items-center gap-4"
                    >
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      <div className="flex-1">
                        <p className="font-medium text-emerald-400">Interview Complete!</p>
                        <p className="text-sm text-white/40">Your responses have been recorded.</p>
                      </div>
                      <button
                        onClick={() => navigate('/results')}
                        className="btn-secondary px-5 py-2"
                      >
                        View Results
                      </button>
                    </motion.div>
                  )}

                  <div className="flex gap-3">
                    {/* Voice Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleRecording}
                      disabled={interviewComplete}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        isRecording
                          ? 'bg-rose-500 shadow-glow-sm'
                          : 'bg-dark-800 text-white/50 hover:text-white hover:bg-dark-700 border border-white/5'
                      } disabled:opacity-50`}
                    >
                      {isRecording ? (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        >
                          <MicOff className="w-5 h-5 text-white" />
                        </motion.div>
                      ) : (
                        <Mic className="w-5 h-5" />
                      )}
                    </motion.button>

                    {/* Text Input */}
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                        placeholder="Type your answer..."
                        disabled={interviewComplete || isThinking}
                        className="w-full h-12 px-5 glass-inner border border-white/5 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-all disabled:opacity-50"
                      />
                      {inputValue && (
                        <button
                          onClick={() => setInputValue('')}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Send Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmitAnswer}
                      disabled={!inputValue.trim() || isThinking || interviewComplete}
                      className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white disabled:opacity-50 shadow-glow-sm"
                    >
                      {isThinking ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </motion.button>
                  </div>

                  {isRecording && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 flex items-center justify-center gap-2 text-rose-400"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-2 bg-rose-500 rounded-full"
                      />
                      <span className="text-sm">Recording...</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
