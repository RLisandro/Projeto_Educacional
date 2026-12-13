import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type {
  AnswerOption,
  Badge,
  Discipline,
  DisciplineProgress,
  InsertUser,
  Question,
  QuestionWithOptions,
  Quiz,
  QuizAttempt,
  QuizWithQuestions,
  User,
  UserAnswer,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

type SqliteRow = Record<string, unknown>;
type SeedData = {
  disciplines: Array<{
    id: number;
    name: string;
    description: string | null;
    icon: string | null;
    color: string | null;
    order: number;
  }>;
  quizzes: Array<{
    id: number;
    disciplineId: number;
    title: string;
    description: string | null;
    difficulty: "easy" | "medium" | "hard";
    pointsReward: number;
    timeLimit: number | null;
    questions: Array<{
      text: string;
      explanation: string | null;
      options: Array<{ text: string; isCorrect: boolean }>;
    }>;
  }>;
  badges: Array<{
    name: string;
    description: string | null;
    icon: string | null;
    requirement: string;
  }>;
  dailyChallenges: Array<{
    id: number;
    date: string | null;
    title: string;
    description: string | null;
    reward: number;
    requirement: string;
  }>;
};

const projectRoot = process.cwd();
const dataDirectory = path.resolve(projectRoot, "data");
const databasePath = path.resolve(dataDirectory, "educacao-e-mais.sqlite");
let database: DatabaseSync | null = null;
let databaseInitialized = false;

function nowIso() {
  return new Date().toISOString();
}

function toDate(value: unknown): Date {
  return value instanceof Date ? value : new Date(String(value));
}

function loadSeedData(): SeedData {
  const seedPath = path.resolve(dataDirectory, "content-seed.json");
  return JSON.parse(fs.readFileSync(seedPath, "utf8")) as SeedData;
}

function rowCount(db: DatabaseSync, table: string) {
  const row = db.prepare(`SELECT COUNT(*) AS count FROM "${table}"`).get() as SqliteRow;
  return Number(row.count ?? 0);
}

function createSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      openId TEXT NOT NULL UNIQUE,
      name TEXT,
      email TEXT,
      loginMethod TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      totalPoints INTEGER NOT NULL DEFAULT 0,
      currentLevel INTEGER NOT NULL DEFAULT 1,
      totalQuizzesCompleted INTEGER NOT NULL DEFAULT 0,
      correctAnswers INTEGER NOT NULL DEFAULT 0,
      totalAnswers INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      lastSignedIn TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS disciplines (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      icon TEXT,
      color TEXT,
      "order" INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quizzes (
      id INTEGER PRIMARY KEY,
      disciplineId INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      difficulty TEXT NOT NULL DEFAULT 'medium',
      pointsReward INTEGER NOT NULL DEFAULT 100,
      totalQuestions INTEGER NOT NULL,
      timeLimit INTEGER,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY (disciplineId) REFERENCES disciplines(id)
    );

    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY,
      quizId INTEGER NOT NULL,
      text TEXT NOT NULL,
      explanation TEXT,
      "order" INTEGER NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (quizId) REFERENCES quizzes(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS answerOptions (
      id INTEGER PRIMARY KEY,
      questionId INTEGER NOT NULL,
      text TEXT NOT NULL,
      isCorrect INTEGER NOT NULL DEFAULT 0,
      "order" INTEGER NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quizAttempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      quizId INTEGER NOT NULL,
      score INTEGER NOT NULL,
      correctAnswers INTEGER NOT NULL,
      totalQuestions INTEGER NOT NULL,
      pointsEarned INTEGER NOT NULL,
      completedAt TEXT NOT NULL,
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (quizId) REFERENCES quizzes(id)
    );

    CREATE TABLE IF NOT EXISTS userAnswers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quizAttemptId INTEGER NOT NULL,
      questionId INTEGER NOT NULL,
      selectedAnswerId INTEGER NOT NULL,
      isCorrect INTEGER NOT NULL,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (quizAttemptId) REFERENCES quizAttempts(id) ON DELETE CASCADE,
      FOREIGN KEY (questionId) REFERENCES questions(id),
      FOREIGN KEY (selectedAnswerId) REFERENCES answerOptions(id)
    );

    CREATE TABLE IF NOT EXISTS badges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      icon TEXT,
      requirement TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS userBadges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      badgeId INTEGER NOT NULL,
      unlockedAt TEXT NOT NULL,
      UNIQUE(userId, badgeId),
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (badgeId) REFERENCES badges(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS disciplineProgress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      disciplineId INTEGER NOT NULL,
      quizzesCompleted INTEGER NOT NULL DEFAULT 0,
      correctAnswers INTEGER NOT NULL DEFAULT 0,
      totalAnswers INTEGER NOT NULL DEFAULT 0,
      totalPoints INTEGER NOT NULL DEFAULT 0,
      lastAttemptAt TEXT,
      updatedAt TEXT NOT NULL,
      UNIQUE(userId, disciplineId),
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (disciplineId) REFERENCES disciplines(id)
    );

    CREATE TABLE IF NOT EXISTS dailyChallenges (
      id INTEGER PRIMARY KEY,
      date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      reward INTEGER NOT NULL DEFAULT 50,
      requirement TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS userChallengeCompletions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      challengeId INTEGER NOT NULL,
      completedAt TEXT NOT NULL,
      UNIQUE(userId, challengeId),
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (challengeId) REFERENCES dailyChallenges(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS userStreaks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL UNIQUE,
      currentStreak INTEGER NOT NULL DEFAULT 0,
      longestStreak INTEGER NOT NULL DEFAULT 0,
      lastActivityDate TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'info',
      read INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
}

function seedContent(db: DatabaseSync) {
  if (rowCount(db, "disciplines") > 0) return;

  const seed = loadSeedData();
  const timestamp = nowIso();
  const insertDiscipline = db.prepare(
    `INSERT INTO disciplines (id, name, description, icon, color, "order", createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const discipline of seed.disciplines) {
    insertDiscipline.run(
      discipline.id,
      discipline.name,
      discipline.description,
      discipline.icon,
      discipline.color,
      discipline.order,
      timestamp,
    );
  }

  const insertQuiz = db.prepare(
    `INSERT INTO quizzes (id, disciplineId, title, description, difficulty, pointsReward, totalQuestions, timeLimit, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const insertQuestion = db.prepare(
    `INSERT INTO questions (id, quizId, text, explanation, "order", createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
  );
  const insertOption = db.prepare(
    `INSERT INTO answerOptions (id, questionId, text, isCorrect, "order", createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
  );

  for (const quiz of seed.quizzes) {
    insertQuiz.run(
      quiz.id,
      quiz.disciplineId,
      quiz.title,
      quiz.description,
      quiz.difficulty,
      quiz.pointsReward,
      quiz.questions.length,
      quiz.timeLimit,
      timestamp,
      timestamp,
    );
    quiz.questions.forEach((question, questionIndex) => {
      const questionId = quiz.id * 100 + questionIndex + 1;
      insertQuestion.run(
        questionId,
        quiz.id,
        question.text,
        question.explanation,
        questionIndex + 1,
        timestamp,
      );
      question.options.forEach((option, optionIndex) => {
        insertOption.run(
          questionId * 10 + optionIndex + 1,
          questionId,
          option.text,
          option.isCorrect ? 1 : 0,
          optionIndex + 1,
          timestamp,
        );
      });
    });
  }

  const insertBadge = db.prepare(
    `INSERT INTO badges (name, description, icon, requirement, createdAt) VALUES (?, ?, ?, ?, ?)`,
  );
  for (const badge of seed.badges) {
    insertBadge.run(badge.name, badge.description, badge.icon, badge.requirement, timestamp);
  }

  const insertChallenge = db.prepare(
    `INSERT INTO dailyChallenges (id, date, title, description, reward, requirement, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const challenge of seed.dailyChallenges) {
    insertChallenge.run(
      challenge.id,
      challenge.date ?? timestamp,
      challenge.title,
      challenge.description,
      challenge.reward,
      challenge.requirement,
      timestamp,
    );
  }
}

function initializeDatabase() {
  if (databaseInitialized) return database;
  fs.mkdirSync(dataDirectory, { recursive: true });
  database = new DatabaseSync(databasePath);
  createSchema(database);
  seedContent(database);
  databaseInitialized = true;
  console.log(`[SQLite] Banco local pronto em ${databasePath}`);
  return database;
}

export async function getDb(): Promise<DatabaseSync | null> {
  try {
    return initializeDatabase();
  } catch (error) {
    console.error("[SQLite] Falha ao inicializar o banco local:", error);
    return null;
  }
}

function userFromRow(row: SqliteRow): User {
  return {
    id: Number(row.id),
    openId: String(row.openId),
    name: row.name == null ? null : String(row.name),
    email: row.email == null ? null : String(row.email),
    loginMethod: row.loginMethod == null ? null : String(row.loginMethod),
    role: row.role === "admin" ? "admin" : "user",
    totalPoints: Number(row.totalPoints ?? 0),
    currentLevel: Number(row.currentLevel ?? 1),
    totalQuizzesCompleted: Number(row.totalQuizzesCompleted ?? 0),
    correctAnswers: Number(row.correctAnswers ?? 0),
    totalAnswers: Number(row.totalAnswers ?? 0),
    createdAt: toDate(row.createdAt),
    updatedAt: toDate(row.updatedAt),
    lastSignedIn: toDate(row.lastSignedIn),
  };
}

function disciplineFromRow(row: SqliteRow): Discipline {
  return {
    id: Number(row.id),
    name: String(row.name),
    description: row.description == null ? null : String(row.description),
    icon: row.icon == null ? null : String(row.icon),
    color: row.color == null ? null : String(row.color),
    order: Number(row.order ?? 0),
    createdAt: toDate(row.createdAt),
  };
}

function quizFromRow(row: SqliteRow): Quiz {
  return {
    id: Number(row.id),
    disciplineId: Number(row.disciplineId),
    title: String(row.title),
    description: row.description == null ? null : String(row.description),
    difficulty: row.difficulty === "easy" || row.difficulty === "hard" ? row.difficulty : "medium",
    pointsReward: Number(row.pointsReward ?? 100),
    totalQuestions: Number(row.totalQuestions ?? 0),
    timeLimit: row.timeLimit == null ? null : Number(row.timeLimit),
    createdAt: toDate(row.createdAt),
    updatedAt: toDate(row.updatedAt),
  };
}

function questionFromRow(row: SqliteRow): Question {
  return {
    id: Number(row.id),
    quizId: Number(row.quizId),
    text: String(row.text),
    explanation: row.explanation == null ? null : String(row.explanation),
    order: Number(row.order),
    createdAt: toDate(row.createdAt),
  };
}

function optionFromRow(row: SqliteRow): AnswerOption {
  return {
    id: Number(row.id),
    questionId: Number(row.questionId),
    text: String(row.text),
    isCorrect: Boolean(row.isCorrect),
    order: Number(row.order),
    createdAt: toDate(row.createdAt),
  };
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;

  const current = await getUserByOpenId(user.openId);
  const timestamp = nowIso();
  if (!current) {
    db.prepare(
      `INSERT INTO users (openId, name, email, loginMethod, role, totalPoints, currentLevel, totalQuizzesCompleted, correctAnswers, totalAnswers, createdAt, updatedAt, lastSignedIn) VALUES (?, ?, ?, ?, ?, 0, 1, 0, 0, 0, ?, ?, ?)`,
    ).run(
      user.openId,
      user.name ?? null,
      user.email ?? null,
      user.loginMethod ?? null,
      user.role ?? (user.openId === ENV.ownerOpenId ? "admin" : "user"),
      timestamp,
      timestamp,
      user.lastSignedIn ? user.lastSignedIn.toISOString() : timestamp,
    );
    return;
  }

  const sets: string[] = ["updatedAt = ?", "lastSignedIn = ?"];
  const values: unknown[] = [timestamp, user.lastSignedIn ? user.lastSignedIn.toISOString() : timestamp];
  const fields: Array<keyof InsertUser> = ["name", "email", "loginMethod", "role"];
  for (const field of fields) {
    if (user[field] !== undefined) {
      sets.push(`${field} = ?`);
      values.push(user[field]);
    }
  }
  values.push(user.openId);
  db.prepare(`UPDATE users SET ${sets.join(", ")} WHERE openId = ?`).run(...(values as any[]));
}

export async function getUserByOpenId(openId: string): Promise<User | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM users WHERE openId = ? LIMIT 1`).get(openId) as SqliteRow | undefined;
  return row ? userFromRow(row) : undefined;
}

export async function getDisciplines(): Promise<Discipline[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM disciplines ORDER BY "order"`).all() as SqliteRow[]).map(disciplineFromRow);
}

export async function getDisciplineById(id: number): Promise<Discipline | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM disciplines WHERE id = ? LIMIT 1`).get(id) as SqliteRow | undefined;
  return row ? disciplineFromRow(row) : undefined;
}

export async function getQuizzesByDiscipline(disciplineId: number): Promise<Quiz[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM quizzes WHERE disciplineId = ? ORDER BY id`).all(disciplineId) as SqliteRow[]).map(quizFromRow);
}

export async function getQuizById(id: number): Promise<Quiz | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM quizzes WHERE id = ? LIMIT 1`).get(id) as SqliteRow | undefined;
  return row ? quizFromRow(row) : undefined;
}

export async function getQuestionsByQuiz(quizId: number): Promise<Question[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM questions WHERE quizId = ? ORDER BY "order"`).all(quizId) as SqliteRow[]).map(questionFromRow);
}

export async function getAnswerOptionsByQuestion(questionId: number): Promise<AnswerOption[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM answerOptions WHERE questionId = ? ORDER BY "order"`).all(questionId) as SqliteRow[]).map(optionFromRow);
}

export async function getQuizWithQuestions(quizId: number): Promise<QuizWithQuestions | undefined> {
  const quiz = await getQuizById(quizId);
  if (!quiz) return undefined;
  const questions = await getQuestionsByQuiz(quizId);
  const questionsWithOptions: QuestionWithOptions[] = await Promise.all(
    questions.map(async question => ({ ...question, options: await getAnswerOptionsByQuestion(question.id) })),
  );
  return { ...quiz, questions: questionsWithOptions };
}

export async function createQuizAttempt(
  userId: number,
  quizId: number,
  score: number,
  correctAnswers: number,
  totalQuestions: number,
  pointsEarned: number,
) {
  const db = await getDb();
  if (!db) return undefined;
  const result = db.prepare(
    `INSERT INTO quizAttempts (userId, quizId, score, correctAnswers, totalQuestions, pointsEarned, completedAt) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(userId, quizId, score, correctAnswers, totalQuestions, pointsEarned, nowIso());
  return { insertId: Number(result.lastInsertRowid) };
}

export async function createUserAnswer(
  quizAttemptId: number,
  questionId: number,
  selectedAnswerId: number,
  isCorrect: boolean,
) {
  const db = await getDb();
  if (!db) return undefined;
  return db.prepare(
    `INSERT INTO userAnswers (quizAttemptId, questionId, selectedAnswerId, isCorrect, createdAt) VALUES (?, ?, ?, ?, ?)`,
  ).run(quizAttemptId, questionId, selectedAnswerId, isCorrect ? 1 : 0, nowIso());
}

function attemptFromRow(row: SqliteRow): QuizAttempt {
  return {
    id: Number(row.id),
    userId: Number(row.userId),
    quizId: Number(row.quizId),
    score: Number(row.score),
    correctAnswers: Number(row.correctAnswers),
    totalQuestions: Number(row.totalQuestions),
    pointsEarned: Number(row.pointsEarned),
    completedAt: toDate(row.completedAt),
  };
}

function answerFromRow(row: SqliteRow): UserAnswer {
  return {
    id: Number(row.id),
    quizAttemptId: Number(row.quizAttemptId),
    questionId: Number(row.questionId),
    selectedAnswerId: Number(row.selectedAnswerId),
    isCorrect: Boolean(row.isCorrect),
    createdAt: toDate(row.createdAt),
  };
}

export async function getUserQuizAttempts(userId: number, limit = 10): Promise<QuizAttempt[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM quizAttempts WHERE userId = ? ORDER BY completedAt DESC LIMIT ?`).all(userId, limit) as SqliteRow[]).map(attemptFromRow);
}

export async function getQuizAttemptById(id: number): Promise<QuizAttempt | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM quizAttempts WHERE id = ? LIMIT 1`).get(id) as SqliteRow | undefined;
  return row ? attemptFromRow(row) : undefined;
}

export async function getUserAnswersForAttempt(quizAttemptId: number): Promise<UserAnswer[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM userAnswers WHERE quizAttemptId = ? ORDER BY id`).all(quizAttemptId) as SqliteRow[]).map(answerFromRow);
}

export async function addUserPoints(userId: number, pointsToAdd: number, countQuiz = false) {
  const db = await getDb();
  if (!db) return;
  const user = await getUserById(userId);
  if (!user) return;
  const newTotalPoints = user.totalPoints + pointsToAdd;
  const newLevel = calculateLevel(newTotalPoints);
  db.prepare(
    `UPDATE users SET totalPoints = ?, currentLevel = ?, totalQuizzesCompleted = ?, updatedAt = ? WHERE id = ?`,
  ).run(newTotalPoints, newLevel, user.totalQuizzesCompleted + (countQuiz ? 1 : 0), nowIso(), userId);
}

export async function updateUserPoints(userId: number, pointsToAdd: number) {
  return addUserPoints(userId, pointsToAdd, true);
}

export async function updateUserStats(userId: number, correctAnswers: number, totalAnswers: number) {
  const db = await getDb();
  if (!db) return;
  const user = await getUserById(userId);
  if (!user) return;
  db.prepare(`UPDATE users SET correctAnswers = ?, totalAnswers = ?, updatedAt = ? WHERE id = ?`).run(
    user.correctAnswers + correctAnswers,
    user.totalAnswers + totalAnswers,
    nowIso(),
    userId,
  );
}

async function getUserById(id: number): Promise<User | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM users WHERE id = ? LIMIT 1`).get(id) as SqliteRow | undefined;
  return row ? userFromRow(row) : undefined;
}

export function calculateLevel(totalPoints: number): number {
  if (totalPoints < 100) return 1;
  if (totalPoints < 250) return 2;
  if (totalPoints < 450) return 3;
  if (totalPoints < 700) return 4;
  if (totalPoints < 1000) return 5;
  return Math.floor((totalPoints - 1000) / 500) + 6;
}

export function calculatePointsForQuiz(correctAnswers: number, totalQuestions: number, difficulty: string): number {
  if (totalQuestions <= 0 || correctAnswers <= 0) return 0;
  const accuracyMultiplier = Math.min(correctAnswers, totalQuestions) / totalQuestions;
  const difficultyMultiplier = difficulty === "hard" ? 1.5 : difficulty === "medium" ? 1.2 : 1;
  return Math.round(100 * accuracyMultiplier * difficultyMultiplier);
}

function badgeFromRow(row: SqliteRow): Badge {
  return {
    id: Number(row.id),
    name: String(row.name),
    description: row.description == null ? null : String(row.description),
    icon: row.icon == null ? null : String(row.icon),
    requirement: String(row.requirement),
    createdAt: toDate(row.createdAt),
  };
}

export async function getAllBadges(): Promise<Badge[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM badges ORDER BY id`).all() as SqliteRow[]).map(badgeFromRow);
}

export async function getUserBadges(userId: number): Promise<Array<{ badge: Badge }>> {
  const db = await getDb();
  if (!db) return [];
  const rows = db.prepare(`SELECT b.* FROM userBadges ub JOIN badges b ON b.id = ub.badgeId WHERE ub.userId = ? ORDER BY ub.unlockedAt DESC`).all(userId) as SqliteRow[];
  return rows.map(row => ({ badge: badgeFromRow(row) }));
}

export async function unlockBadgeForUser(userId: number, badgeId: number) {
  const db = await getDb();
  if (!db) return;
  db.prepare(`INSERT OR IGNORE INTO userBadges (userId, badgeId, unlockedAt) VALUES (?, ?, ?)`).run(userId, badgeId, nowIso());
}

export async function checkAndUnlockBadges(userId: number) {
  const user = await getUserById(userId);
  if (!user) return;
  for (const badge of await getAllBadges()) {
    if (checkBadgeRequirement(badge.requirement, user)) await unlockBadgeForUser(userId, badge.id);
  }
}

function checkBadgeRequirement(requirement: string, user: User): boolean {
  if (requirement.startsWith("correct_answers_")) return user.correctAnswers >= Number(requirement.split("_")[2]);
  if (requirement.startsWith("level_")) return user.currentLevel >= Number(requirement.split("_")[1]);
  if (requirement.startsWith("points_")) return user.totalPoints >= Number(requirement.split("_")[1]);
  if (requirement.startsWith("quizzes_")) return user.totalQuizzesCompleted >= Number(requirement.split("_")[1]);
  return false;
}

function progressFromRow(row: SqliteRow): DisciplineProgress {
  return {
    id: Number(row.id),
    userId: Number(row.userId),
    disciplineId: Number(row.disciplineId),
    quizzesCompleted: Number(row.quizzesCompleted),
    correctAnswers: Number(row.correctAnswers),
    totalAnswers: Number(row.totalAnswers),
    totalPoints: Number(row.totalPoints),
    lastAttemptAt: row.lastAttemptAt == null ? null : toDate(row.lastAttemptAt),
    updatedAt: toDate(row.updatedAt),
  };
}

export async function updateDisciplineProgress(userId: number, disciplineId: number, correctAnswers: number, totalAnswers: number, pointsEarned: number) {
  const db = await getDb();
  if (!db) return;
  const existing = await getDisciplineProgressForUser(userId, disciplineId);
  const timestamp = nowIso();
  if (existing) {
    db.prepare(`UPDATE disciplineProgress SET quizzesCompleted = ?, correctAnswers = ?, totalAnswers = ?, totalPoints = ?, lastAttemptAt = ?, updatedAt = ? WHERE id = ?`).run(
      existing.quizzesCompleted + 1,
      existing.correctAnswers + correctAnswers,
      existing.totalAnswers + totalAnswers,
      existing.totalPoints + pointsEarned,
      timestamp,
      timestamp,
      existing.id,
    );
  } else {
    db.prepare(`INSERT INTO disciplineProgress (userId, disciplineId, quizzesCompleted, correctAnswers, totalAnswers, totalPoints, lastAttemptAt, updatedAt) VALUES (?, ?, 1, ?, ?, ?, ?, ?)`).run(
      userId,
      disciplineId,
      correctAnswers,
      totalAnswers,
      pointsEarned,
      timestamp,
      timestamp,
    );
  }
}

export async function getUserDisciplineProgress(userId: number): Promise<DisciplineProgress[]> {
  const db = await getDb();
  if (!db) return [];
  return (db.prepare(`SELECT * FROM disciplineProgress WHERE userId = ? ORDER BY disciplineId`).all(userId) as SqliteRow[]).map(progressFromRow);
}

export async function getDisciplineProgressForUser(userId: number, disciplineId: number): Promise<DisciplineProgress | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT * FROM disciplineProgress WHERE userId = ? AND disciplineId = ? LIMIT 1`).get(userId, disciplineId) as SqliteRow | undefined;
  return row ? progressFromRow(row) : undefined;
}

export async function getGlobalRanking(limit = 50) {
  const db = await getDb();
  if (!db) return [];
  return db.prepare(`SELECT id, name, totalPoints, currentLevel, totalQuizzesCompleted, correctAnswers, totalAnswers FROM users ORDER BY totalPoints DESC, id ASC LIMIT ?`).all(limit) as Array<{
    id: number;
    name: string | null;
    totalPoints: number;
    currentLevel: number;
    totalQuizzesCompleted: number;
    correctAnswers: number;
    totalAnswers: number;
  }>;
}

export async function getUserRank(userId: number) {
  const user = await getUserById(userId);
  if (!user) return undefined;
  const db = await getDb();
  if (!db) return undefined;
  const row = db.prepare(`SELECT COUNT(*) AS rank FROM users WHERE totalPoints > ?`).get(user.totalPoints) as SqliteRow;
  return { user, rank: Number(row.rank ?? 0) + 1 };
}
