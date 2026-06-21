import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Role, Experience, InterviewType, Question, getQuestionsForInterview } from '../data/questionBank';

export interface Answer {
  questionId: string;
  answer: string;
  timestamp: Date;
  timeSpent: number; // in seconds
}

export interface QuestionScore {
  questionId: string;
  score: number;
  technicalScore: number;
  communicationScore: number;
  feedback: string;
  keywords: string[];
  answeredKeywords: string[];
}

export interface InterviewSession {
  id: string;
  role: Role;
  experience: Experience;
  type: InterviewType;
  questions: Question[];
  answers: Answer[];
  scores: QuestionScore[];
  startTime: Date;
  endTime?: Date;
  completed: boolean;
  overallScore?: number;
  technicalScore?: number;
  communicationScore?: number;
}

export interface InterviewHistory {
  sessions: InterviewSession[];
}

interface InterviewContextType {
  currentSession: InterviewSession | null;
  history: InterviewHistory;
  startInterview: (role: Role, experience: Experience, type: InterviewType) => void;
  submitAnswer: (questionId: string, answer: string, timeSpent: number) => void;
  getCurrentQuestion: () => Question | null;
  progressToNextQuestion: () => void;
  completeInterview: () => void;
  getResults: () => InterviewSession | null;
  clearCurrentSession: () => void;
  deleteHistorySession: (sessionId: string) => void;
}

const InterviewContext = createContext<InterviewContextType | undefined>(undefined);

const HISTORY_KEY = 'interviewAI_history';

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [currentSession, setCurrentSession] = useState<InterviewSession | null>(null);
  const [history, setHistory] = useState<InterviewHistory>({ sessions: [] });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Load history from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        parsed.sessions = parsed.sessions.map((session: InterviewSession) => ({
          ...session,
          startTime: new Date(session.startTime),
          endTime: session.endTime ? new Date(session.endTime) : undefined,
          answers: session.answers.map((a: Answer) => ({
            ...a,
            timestamp: new Date(a.timestamp),
          })),
        }));
        setHistory(parsed);
      } catch (e) {
        console.error('Failed to parse interview history', e);
      }
    }
  }, []);

  // Save history to localStorage
  const saveHistory = useCallback((newHistory: InterviewHistory) => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  }, []);

  const startInterview = useCallback((role: Role, experience: Experience, type: InterviewType) => {
    const questions = getQuestionsForInterview(role, experience, type, 5);
    const session: InterviewSession = {
      id: Math.random().toString(36).substr(2, 9),
      role,
      experience,
      type,
      questions,
      answers: [],
      scores: [],
      startTime: new Date(),
      completed: false,
    };
    setCurrentSession(session);
    setCurrentQuestionIndex(0);
  }, []);

  const submitAnswer = useCallback((questionId: string, answer: string, timeSpent: number) => {
    if (!currentSession) return;

    const newAnswer: Answer = {
      questionId,
      answer,
      timestamp: new Date(),
      timeSpent,
    };

    setCurrentSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: [...prev.answers, newAnswer],
      };
    });
  }, [currentSession]);

  const getCurrentQuestion = useCallback((): Question | null => {
    if (!currentSession || currentQuestionIndex >= currentSession.questions.length) {
      return null;
    }
    return currentSession.questions[currentQuestionIndex];
  }, [currentSession, currentQuestionIndex]);

  const progressToNextQuestion = useCallback(() => {
    setCurrentQuestionIndex((prev) => prev + 1);
  }, []);

  const completeInterview = useCallback(() => {
    if (!currentSession) return;

    // Calculate scores for each answer
    const scores: QuestionScore[] = currentSession.answers.map((answer) => {
      const question = currentSession.questions.find((q) => q.id === answer.questionId);
      if (!question) {
        return {
          questionId: answer.questionId,
          score: 50,
          technicalScore: 50,
          communicationScore: 50,
          feedback: 'Unable to evaluate response.',
          keywords: [],
          answeredKeywords: [],
        };
      }

      // Score based on answer length, keywords, and structure
      const answerLower = answer.answer.toLowerCase();
      const answeredKeywords = question.keywords.filter((keyword) =>
        answerLower.includes(keyword.toLowerCase())
      );

      // Calculate technical score based on keyword coverage
      const keywordScore = question.keywords.length > 0
        ? (answeredKeywords.length / question.keywords.length) * 100
        : 50;

      // Calculate communication score based on answer length and structure
      const wordCount = answer.answer.split(/\s+/).length;
      let communicationScore = 50;
      if (wordCount >= 50) communicationScore = 70;
      if (wordCount >= 100) communicationScore = 85;
      if (wordCount >= 150) communicationScore = 95;

      // Check for structure indicators
      if (answer.answer.includes('first') || answer.answer.includes('First')) communicationScore += 5;
      if (answer.answer.includes('second') || answer.answer.includes('Second')) communicationScore += 5;
      if (answer.answer.includes('for example') || answer.answer.includes('For example')) communicationScore += 5;

      communicationScore = Math.min(100, communicationScore);

      // Overall score
      const overallScore = Math.round((keywordScore * 0.6 + communicationScore * 0.4));

      // Generate feedback
      let feedback = '';
      if (overallScore >= 90) {
        feedback = 'Excellent response! Comprehensive coverage of the topic with great communication.';
      } else if (overallScore >= 75) {
        feedback = 'Good answer with solid understanding. Consider adding more specific examples.';
      } else if (overallScore >= 60) {
        feedback = 'Adequate response. Try to cover more key concepts and structure your answer better.';
      } else {
        feedback = 'Needs improvement. Focus on addressing the core concepts and providing more detail.';
      }

      if (answeredKeywords.length < question.keywords.length && question.keywords.length > 0) {
        const missingKeywords = question.keywords.filter((k) => !answeredKeywords.includes(k));
        feedback += ` Consider mentioning: ${missingKeywords.slice(0, 3).join(', ')}.`;
      }

      return {
        questionId: answer.questionId,
        score: overallScore,
        technicalScore: Math.round(keywordScore),
        communicationScore: Math.round(communicationScore),
        feedback,
        keywords: question.keywords,
        answeredKeywords,
      };
    });

    // Calculate overall scores
    const overallScore = scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
      : 0;

    const technicalScore = scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.technicalScore, 0) / scores.length)
      : 0;

    const communicationScore = scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.communicationScore, 0) / scores.length)
      : 0;

    const completedSession: InterviewSession = {
      ...currentSession,
      scores,
      endTime: new Date(),
      completed: true,
      overallScore,
      technicalScore,
      communicationScore,
    };

    // Update history
    const newHistory: InterviewHistory = {
      sessions: [completedSession, ...history.sessions.slice(0, 19)], // Keep last 20 sessions
    };

    setHistory(newHistory);
    saveHistory(newHistory);
    setCurrentSession(completedSession);
  }, [currentSession, history, saveHistory]);

  const getResults = useCallback((): InterviewSession | null => {
    return currentSession?.completed ? currentSession : null;
  }, [currentSession]);

  const clearCurrentSession = useCallback(() => {
    setCurrentSession(null);
    setCurrentQuestionIndex(0);
  }, []);

  const deleteHistorySession = useCallback((sessionId: string) => {
    const newHistory: InterviewHistory = {
      sessions: history.sessions.filter((s) => s.id !== sessionId),
    };
    setHistory(newHistory);
    saveHistory(newHistory);
  }, [history, saveHistory]);

  return (
    <InterviewContext.Provider
      value={{
        currentSession,
        history,
        startInterview,
        submitAnswer,
        getCurrentQuestion,
        progressToNextQuestion,
        completeInterview,
        getResults,
        clearCurrentSession,
        deleteHistorySession,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (context === undefined) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return context;
}
