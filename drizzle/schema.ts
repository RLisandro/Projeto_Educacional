export type Role = "user" | "admin";
export type Difficulty = "easy" | "medium" | "hard";

export interface User {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  role: Role;
  totalPoints: number;
  currentLevel: number;
  totalQuizzesCompleted: number;
  correctAnswers: number;
  totalAnswers: number;
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
}

export type InsertUser = Partial<Omit<User, "id" | "createdAt" | "updatedAt">> &
  Pick<User, "openId">;

export interface Discipline {
  id: number;
  name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  order: number;
  createdAt: Date;
}

export interface Quiz {
  id: number;
  disciplineId: number;
  title: string;
  description: string | null;
  difficulty: Difficulty;
  pointsReward: number;
  totalQuestions: number;
  timeLimit: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: number;
  quizId: number;
  text: string;
  explanation: string | null;
  order: number;
  createdAt: Date;
}

export interface AnswerOption {
  id: number;
  questionId: number;
  text: string;
  isCorrect: boolean;
  order: number;
  createdAt: Date;
}

export interface QuestionWithOptions extends Question {
  options: AnswerOption[];
}

export interface QuizWithQuestions extends Quiz {
  questions: QuestionWithOptions[];
}

export interface QuizAttempt {
  id: number;
  userId: number;
  quizId: number;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  pointsEarned: number;
  completedAt: Date;
}

export interface UserAnswer {
  id: number;
  quizAttemptId: number;
  questionId: number;
  selectedAnswerId: number;
  isCorrect: boolean;
  createdAt: Date;
}

export interface Badge {
  id: number;
  name: string;
  description: string | null;
  icon: string | null;
  requirement: string;
  createdAt: Date;
}

export interface UserBadge {
  id: number;
  userId: number;
  badgeId: number;
  unlockedAt: Date;
}

export interface DisciplineProgress {
  id: number;
  userId: number;
  disciplineId: number;
  quizzesCompleted: number;
  correctAnswers: number;
  totalAnswers: number;
  totalPoints: number;
  lastAttemptAt: Date | null;
  updatedAt: Date;
}

export interface DailyChallenge {
  id: number;
  date: Date;
  title: string;
  description: string | null;
  reward: number;
  requirement: string;
  createdAt: Date;
}

export interface UserChallengeCompletion {
  id: number;
  userId: number;
  challengeId: number;
  completedAt: Date;
}

export interface UserStreak {
  id: number;
  userId: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: Date;
  updatedAt: Date;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "achievement" | string;
  read: number;
  createdAt: Date;
}

export type InsertNotification = Omit<Notification, "id" | "createdAt" | "read"> & {
  read?: number;
  createdAt?: Date;
};
