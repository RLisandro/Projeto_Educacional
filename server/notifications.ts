import type { DatabaseSync } from "node:sqlite";
import { getDb, addUserPoints } from "./db";
import type { InsertNotification, Notification, UserStreak } from "../drizzle/schema";

type SqliteRow = Record<string, unknown>;

function nowIso() {
  return new Date().toISOString();
}

function toDate(value: unknown): Date {
  return value instanceof Date ? value : new Date(String(value));
}

function notificationFromRow(row: SqliteRow): Notification {
  return {
    id: Number(row.id),
    userId: Number(row.userId),
    title: String(row.title),
    message: String(row.message),
    type: String(row.type),
    read: Number(row.read ?? 0),
    createdAt: toDate(row.createdAt),
  };
}

function streakFromRow(row: SqliteRow): UserStreak {
  return {
    id: Number(row.id),
    userId: Number(row.userId),
    currentStreak: Number(row.currentStreak ?? 0),
    longestStreak: Number(row.longestStreak ?? 0),
    lastActivityDate: toDate(row.lastActivityDate),
    updatedAt: toDate(row.updatedAt),
  };
}

function sqlite(db: DatabaseSync | null): DatabaseSync | null {
  return db;
}

export async function createNotification(
  userId: number,
  data: Omit<InsertNotification, "userId">,
): Promise<void> {
  const db = sqlite(await getDb());
  if (!db) return;
  db.prepare(
    `INSERT INTO notifications (userId, title, message, type, read, createdAt) VALUES (?, ?, ?, ?, 0, ?)`,
  ).run(userId, data.title, data.message, data.type, data.createdAt?.toISOString() ?? nowIso());
}

export async function getUnreadNotifications(userId: number): Promise<Notification[]> {
  const db = sqlite(await getDb());
  if (!db) return [];
  return (db.prepare(
    `SELECT * FROM notifications WHERE userId = ? AND read = 0 ORDER BY createdAt DESC LIMIT 10`,
  ).all(userId) as SqliteRow[]).map(notificationFromRow);
}

export async function markNotificationAsRead(userId: number, notificationId: number): Promise<void> {
  const db = sqlite(await getDb());
  if (!db) return;
  db.prepare(`UPDATE notifications SET read = 1 WHERE id = ? AND userId = ?`).run(notificationId, userId);
}

export async function getOrCreateUserStreak(userId: number): Promise<UserStreak | null> {
  const db = sqlite(await getDb());
  if (!db) return null;
  const timestamp = nowIso();
  db.prepare(
    `INSERT OR IGNORE INTO userStreaks (userId, currentStreak, longestStreak, lastActivityDate, updatedAt) VALUES (?, 0, 0, ?, ?)`,
  ).run(userId, timestamp, timestamp);
  const row = db.prepare(`SELECT * FROM userStreaks WHERE userId = ? LIMIT 1`).get(userId) as SqliteRow | undefined;
  return row ? streakFromRow(row) : null;
}

export async function updateUserStreak(userId: number, increment: boolean): Promise<void> {
  const db = sqlite(await getDb());
  if (!db) return;
  const streak = await getOrCreateUserStreak(userId);
  if (!streak) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastActivity = new Date(streak.lastActivityDate);
  lastActivity.setHours(0, 0, 0, 0);
  const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / 86400000);
  let newCurrentStreak = streak.currentStreak;

  if (increment) {
    if (streak.currentStreak === 0) newCurrentStreak = 1;
    else if (daysDiff === 0) return;
    else if (daysDiff === 1) newCurrentStreak = streak.currentStreak + 1;
    else newCurrentStreak = 1;
  }

  db.prepare(
    `UPDATE userStreaks SET currentStreak = ?, longestStreak = ?, lastActivityDate = ?, updatedAt = ? WHERE userId = ?`,
  ).run(newCurrentStreak, Math.max(newCurrentStreak, streak.longestStreak), nowIso(), nowIso(), userId);
}

export async function getTodaysDailyChallenge() {
  const db = sqlite(await getDb());
  if (!db) return null;
  const row = db.prepare(`SELECT * FROM dailyChallenges ORDER BY date DESC, id DESC LIMIT 1`).get() as SqliteRow | undefined;
  if (!row) return null;
  return {
    id: Number(row.id),
    date: toDate(row.date),
    title: String(row.title),
    description: row.description == null ? null : String(row.description),
    reward: Number(row.reward),
    requirement: String(row.requirement),
    createdAt: toDate(row.createdAt),
  };
}

export async function hasUserCompletedTodaysChallenge(userId: number, challengeId: number): Promise<boolean> {
  const db = sqlite(await getDb());
  if (!db) return false;
  const row = db.prepare(`SELECT 1 AS completed FROM userChallengeCompletions WHERE userId = ? AND challengeId = ? LIMIT 1`).get(userId, challengeId) as SqliteRow | undefined;
  return Boolean(row);
}

export async function completeDailyChallenge(
  userId: number,
  challengeId: number,
): Promise<{ completed: boolean; reward: number }> {
  const db = sqlite(await getDb());
  if (!db) return { completed: false, reward: 0 };
  const challenge = db.prepare(`SELECT * FROM dailyChallenges WHERE id = ? LIMIT 1`).get(challengeId) as SqliteRow | undefined;
  if (!challenge) throw new Error("Daily challenge not found");

  const result = db.prepare(
    `INSERT OR IGNORE INTO userChallengeCompletions (userId, challengeId, completedAt) VALUES (?, ?, ?)`,
  ).run(userId, challengeId, nowIso());
  if (Number(result.changes) === 0) return { completed: false, reward: 0 };

  const reward = Number(challenge.reward ?? 0);
  await addUserPoints(userId, reward, false);
  await updateUserStreak(userId, true);
  await createNotification(userId, {
    title: "Desafio Diário Completado!",
    message: "Você completou o desafio de hoje e mantém sua sequência!",
    type: "achievement",
  });
  return { completed: true, reward };
}
