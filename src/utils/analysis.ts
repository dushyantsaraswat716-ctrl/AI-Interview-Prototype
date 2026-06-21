import { InterviewSession, QuestionScore } from '../context/InterviewContext';
import { getQuestionById } from '../data/questionBank';

export interface AnalysisResult {
  overallAssessment: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  categoryAnalysis: CategoryAnalysis[];
  improvementTips: string[];
}

export interface CategoryAnalysis {
  category: string;
  score: number;
  questionCount: number;
  avgTime: number;
}

export function analyzeInterview(session: InterviewSession): AnalysisResult {
  const { scores, answers, questions } = session;

  // If no scores, return default
  if (scores.length === 0) {
    return {
      overallAssessment: 'No answers were provided during the interview.',
      strengths: [],
      weaknesses: ['Complete all questions to receive feedback'],
      recommendations: ['Try completing a full interview session'],
      categoryAnalysis: [],
      improvementTips: ['Practice answering questions thoroughly'],
    };
  }

  // Calculate per-category performance
  const categoryMap = new Map<string, { scores: number[]; times: number[] }>();
  scores.forEach((score) => {
    const question = getQuestionById(score.questionId);
    if (question) {
      const cat = question.category;
      const answer = answers.find((a) => a.questionId === score.questionId);
      if (!categoryMap.has(cat)) {
        categoryMap.set(cat, { scores: [], times: [] });
      }
      const data = categoryMap.get(cat)!;
      data.scores.push(score.score);
      if (answer) data.times.push(answer.timeSpent);
    }
  });

  const categoryAnalysis: CategoryAnalysis[] = Array.from(categoryMap.entries()).map(
    ([category, data]) => ({
      category,
      score: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
      questionCount: data.scores.length,
      avgTime: data.times.length > 0
        ? Math.round(data.times.reduce((a, b) => a + b, 0) / data.times.length)
        : 0,
    })
  );

  // Determine strengths
  const strengths: string[] = [];
  const avgScore = scores.reduce((sum, s) => sum + s.score, 0) / scores.length;
  const avgCommScore = scores.reduce((sum, s) => sum + s.communicationScore, 0) / scores.length;
  const avgTechScore = scores.reduce((sum, s) => sum + s.technicalScore, 0) / scores.length;

  if (avgCommScore >= 80) {
    strengths.push('Strong communication skills with clear, well-structured responses');
  }
  if (avgTechScore >= 80) {
    strengths.push('Excellent technical knowledge demonstrated across topics');
  }
  if (avgScore >= 85) {
    strengths.push('Consistent high-quality responses throughout the interview');
  }

  // Top performing categories
  const topCategories = categoryAnalysis
    .filter((c) => c.score >= 85)
    .map((c) => c.category);

  if (topCategories.length > 0) {
    strengths.push(`Strong performance in: ${topCategories.slice(0, 3).join(', ')}`);
  }

  // Check keyword usage
  const totalKeywords = scores.reduce((sum, s) => sum + s.keywords.length, 0);
  const answeredKeywords = scores.reduce((sum, s) => sum + s.answeredKeywords.length, 0);
  const keywordRatio = totalKeywords > 0 ? answeredKeywords / totalKeywords : 0;

  if (keywordRatio >= 0.7) {
    strengths.push('Excellent use of industry-standard terminology and keywords');
  }

  // Determine weaknesses
  const weaknesses: string[] = [];

  if (avgCommScore < 70) {
    weaknesses.push('Communication could be improved - consider structuring answers more clearly');
  }
  if (avgTechScore < 70) {
    weaknesses.push('Technical depth needs work - focus on core concepts');
  }

  const lowCategories = categoryAnalysis.filter((c) => c.score < 70).map((c) => c.category);
  if (lowCategories.length > 0) {
    weaknesses.push(`Areas needing attention: ${lowCategories.join(', ')}`);
  }

  if (keywordRatio < 0.5) {
    weaknesses.push('Missing key terminology - include relevant technical terms');
  }

  // Time analysis
  const avgTime = answers.length > 0
    ? answers.reduce((sum, a) => sum + a.timeSpent, 0) / answers.length
    : 0;
  if (avgTime < 30) {
    weaknesses.push('Responses may be too brief - provide more detailed explanations');
  } else if (avgTime > 180) {
    weaknesses.push('Responses may be too long - practice being more concise');
  }

  // Generate recommendations
  const recommendations: string[] = [];

  if (session.role === 'frontend') {
    recommendations.push('Review core JavaScript concepts including closures, prototypes, and async patterns');
    recommendations.push('Practice explaining React component lifecycle and hooks');
  } else if (session.role === 'backend') {
    recommendations.push('Strengthen understanding of database design and optimization');
    recommendations.push('Practice explaining API design patterns and microservices');
  } else if (session.role === 'pm') {
    recommendations.push('Develop more structured frameworks for prioritization');
    recommendations.push('Practice STAR method for behavioral questions');
  } else if (session.role === 'data') {
    recommendations.push('Review statistical concepts and machine learning fundamentals');
    recommendations.push('Practice explaining model selection and evaluation');
  }

  // Score-based recommendations
  if (avgTechScore < 75) {
    recommendations.push('Consider studying foundational concepts in more depth');
  }
  if (avgCommScore < 75) {
    recommendations.push('Practice structuring answers using the STAR method');
  }

  // Overall assessment
  let overallAssessment = '';
  if (avgScore >= 90) {
    overallAssessment = 'Outstanding performance! You demonstrated excellent knowledge and communication skills. Ready for senior-level interviews.';
  } else if (avgScore >= 80) {
    overallAssessment = 'Strong performance with good technical knowledge and communication. Minor improvements could make you interview-ready.';
  } else if (avgScore >= 70) {
    overallAssessment = 'Solid foundation with room for improvement. Focus on the identified weak areas.';
  } else if (avgScore >= 60) {
    overallAssessment = 'Adequate performance but significant improvements needed. Consider more preparation time.';
  } else {
    overallAssessment = 'Additional study and practice recommended. Focus on fundamental concepts and clear communication.';
  }

  // Improvement tips
  const improvementTips: string[] = [
    'Practice answering questions out loud to improve verbal communication',
    'Use the STAR method for behavioral questions (Situation, Task, Action, Result)',
    'Include specific examples and metrics when possible',
    'Take a moment to structure your thoughts before answering',
  ];

  if (avgTechScore < avgCommScore) {
    improvementTips.push('Focus more on technical depth in your answers');
  } else if (avgCommScore < avgTechScore) {
    improvementTips.push('Work on explaining concepts more clearly for non-technical audiences');
  }

  return {
    overallAssessment,
    strengths: strengths.length > 0 ? strengths : ['Completed the interview session'],
    weaknesses: weaknesses.length > 0 ? weaknesses : ['Continue practicing consistently'],
    recommendations: recommendations.length > 0 ? recommendations.slice(0, 5) : ['Keep practicing to maintain skills'],
    categoryAnalysis,
    improvementTips,
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    frontend: 'Frontend Developer',
    backend: 'Backend Developer',
    fullstack: 'Full Stack Developer',
    pm: 'Product Manager',
    designer: 'UX/UI Designer',
    data: 'Data Scientist',
  };
  return labels[role] || role;
}

export function getExperienceLabel(experience: string): string {
  const labels: Record<string, string> = {
    entry: 'Entry Level (0-1 years)',
    junior: 'Junior (1-3 years)',
    mid: 'Mid Level (3-5 years)',
    senior: 'Senior (5+ years)',
    lead: 'Tech Lead (7+ years)',
  };
  return labels[experience] || experience;
}

export function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    technical: 'Technical Interview',
    behavioral: 'Behavioral Interview',
    mixed: 'Mixed Interview',
  };
  return labels[type] || type;
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Good';
  if (score >= 70) return 'Satisfactory';
  if (score >= 60) return 'Needs Improvement';
  return 'Poor';
}
