import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getDisciplines,
  getQuizzesByDiscipline,
  getQuizWithQuestions,
  createQuizAttempt,
  createUserAnswer,
  getUserQuizAttempts,
  getQuizAttemptById,
  getUserAnswersForAttempt,
  updateUserPoints,
  updateUserStats,
  calculatePointsForQuiz,
  checkAndUnlockBadges,
  updateDisciplineProgress,
  getUserDisciplineProgress,
  getDisciplineProgressForUser,
  getGlobalRanking,
  getUserRank,
  getUserBadges,
  getAnswerOptionsByQuestion,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============= DISCIPLINES =============
  disciplines: router({
    list: publicProcedure.query(async () => {
      return getDisciplines();
    }),
  }),

  // ============= QUIZZES =============
  quizzes: router({
    listByDiscipline: publicProcedure
      .input(z.object({ disciplineId: z.number() }))
      .query(async ({ input }) => {
        return getQuizzesByDiscipline(input.disciplineId);
      }),

    getWithQuestions: publicProcedure
      .input(z.object({ quizId: z.number() }))
      .query(async ({ input }) => {
        const quiz = await getQuizWithQuestions(input.quizId);
        if (!quiz) throw new Error("Quiz not found");
        
        // Remove correct answer flags from client
        return {
          ...quiz,
          questions: quiz.questions.map(q => ({
            ...q,
            options: q.options.map(o => ({
              id: o.id,
              text: o.text,
              order: o.order,
            })),
          })),
        };
      }),
  }),

  // ============= QUIZ SUBMISSION & SCORING =============
  quizSubmission: router({
    submit: protectedProcedure
      .input(z.object({
        quizId: z.number(),
        answers: z.array(z.object({
          questionId: z.number(),
          selectedAnswerId: z.number(),
        })),
      }))
      .mutation(async ({ input, ctx }) => {
        const userId = ctx.user.id;
        
        // Get quiz details
        const quiz = await getQuizWithQuestions(input.quizId);
        if (!quiz) throw new Error("Quiz not found");

        const expectedQuestionIds = new Set(quiz.questions.map(question => question.id));
        const submittedQuestionIds = new Set(input.answers.map(answer => answer.questionId));
        if (
          input.answers.length !== quiz.questions.length ||
          submittedQuestionIds.size !== quiz.questions.length ||
          Array.from(expectedQuestionIds).some(questionId => !submittedQuestionIds.has(questionId))
        ) {
          throw new Error("Responda todas as questões uma única vez antes de enviar o quiz.");
        }
        
        // Calculate score
        let correctCount = 0;
        const userAnswersData = [];
        
        for (const answer of input.answers) {
          const question = quiz.questions.find(q => q.id === answer.questionId);
          if (!question) continue;
          
          const selectedOption = question.options.find(o => o.id === answer.selectedAnswerId);
          if (!selectedOption) continue;
          
          const isCorrect = selectedOption.isCorrect;
          if (isCorrect) correctCount++;
          
          userAnswersData.push({
            questionId: answer.questionId,
            selectedAnswerId: answer.selectedAnswerId,
            isCorrect,
          });
        }
        
        const score = Math.round((correctCount / quiz.questions.length) * 100);
        const pointsEarned = calculatePointsForQuiz(correctCount, quiz.questions.length, quiz.difficulty);
        
        // Create quiz attempt
        const attemptResult = await createQuizAttempt(
          userId,
          input.quizId,
          score,
          correctCount,
          quiz.questions.length,
          pointsEarned
        );
        
        if (!attemptResult) throw new Error("Não foi possível registrar a tentativa.");
        const attemptId = attemptResult.insertId;
        
        // Store individual answers
        for (const answer of userAnswersData) {
          await createUserAnswer(
            attemptId,
            answer.questionId,
            answer.selectedAnswerId,
            answer.isCorrect
          );
        }
        
        // Update user points and stats
        await updateUserPoints(userId, pointsEarned);
        await updateUserStats(userId, correctCount, quiz.questions.length);
        
        // Update discipline progress
        await updateDisciplineProgress(userId, quiz.disciplineId, correctCount, quiz.questions.length, pointsEarned);
        
        // Check and unlock badges
        await checkAndUnlockBadges(userId);
        
        // Return detailed feedback
        const feedbackData = [];
        for (const answer of input.answers) {
          const question = quiz.questions.find(q => q.id === answer.questionId);
          if (!question) continue;
          
          const selectedOption = question.options.find(o => o.id === answer.selectedAnswerId);
          const correctOption = question.options.find(o => o.isCorrect);
          
          feedbackData.push({
            questionId: answer.questionId,
            questionText: question.text,
            selectedAnswerId: answer.selectedAnswerId,
            selectedAnswerText: selectedOption?.text,
            isCorrect: selectedOption?.isCorrect || false,
            correctAnswerId: correctOption?.id,
            correctAnswerText: correctOption?.text,
            explanation: question.explanation,
          });
        }
        
        return {
          attemptId,
          score,
          correctAnswers: correctCount,
          totalQuestions: quiz.questions.length,
          pointsEarned,
          feedback: feedbackData,
        };
      }),

    getAttemptDetails: protectedProcedure
      .input(z.object({ attemptId: z.number() }))
      .query(async ({ input, ctx }) => {
        const attempt = await getQuizAttemptById(input.attemptId);
        if (!attempt || attempt.userId !== ctx.user.id) {
          throw new Error("Attempt not found or unauthorized");
        }
        
        const userAnswers = await getUserAnswersForAttempt(input.attemptId);
        const quiz = await getQuizWithQuestions(attempt.quizId);
        
        if (!quiz) throw new Error("Quiz not found");
        
        const details = userAnswers.map(ua => {
          const question = quiz.questions.find(q => q.id === ua.questionId);
          const selectedOption = question?.options.find(o => o.id === ua.selectedAnswerId);
          const correctOption = question?.options.find(o => o.isCorrect);
          
          return {
            questionId: ua.questionId,
            questionText: question?.text,
            selectedAnswerText: selectedOption?.text,
            isCorrect: ua.isCorrect,
            correctAnswerText: correctOption?.text,
            explanation: question?.explanation,
          };
        });
        
        return {
          ...attempt,
          details,
        };
      }),
  }),

  // ============= USER PROGRESS & STATS =============
  userProgress: router({
    getStats: protectedProcedure.query(async ({ ctx }) => {
      const userId = ctx.user.id;
      const disciplineProgress = await getUserDisciplineProgress(userId);
      const badges = await getUserBadges(userId);
      const userRank = await getUserRank(userId);
      
      return {
        user: ctx.user,
        disciplineProgress,
        badges: badges.map(b => b.badge),
        rank: userRank?.rank,
        totalUsers: (await getGlobalRanking(10000)).length,
      };
    }),

    getHistory: protectedProcedure
      .input(z.object({ limit: z.number().default(20) }))
      .query(async ({ input, ctx }) => {
        return getUserQuizAttempts(ctx.user.id, input.limit);
      }),

    getDisciplineProgress: protectedProcedure
      .input(z.object({ disciplineId: z.number() }))
      .query(async ({ input, ctx }) => {
        return getDisciplineProgressForUser(ctx.user.id, input.disciplineId);
      }),
  }),

  // ============= RANKING =============
  ranking: router({
    getGlobal: publicProcedure
      .input(z.object({ limit: z.number().default(50) }))
      .query(async ({ input }) => {
        return getGlobalRanking(input.limit);
      }),

    getUserRank: protectedProcedure.query(async ({ ctx }) => {
      return getUserRank(ctx.user.id);
    }),
  }),

  // ============= BADGES =============
  badges: router({
    getUserBadges: protectedProcedure.query(async ({ ctx }) => {
      return getUserBadges(ctx.user.id);
    }),
  }),

  // ============= NOTIFICATIONS =============
  notifications: router({
    getUnread: protectedProcedure.query(async ({ ctx }) => {
      const { getUnreadNotifications } = await import("./notifications");
      return getUnreadNotifications(ctx.user.id);
    }),

    markAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const { markNotificationAsRead } = await import("./notifications");
        await markNotificationAsRead(ctx.user.id, input.notificationId);
        return { success: true };
      }),
  }),

  // ============= DAILY CHALLENGES =============
  dailyChallenge: router({
    getToday: protectedProcedure.query(async ({ ctx }) => {
      const { getTodaysDailyChallenge, hasUserCompletedTodaysChallenge, getOrCreateUserStreak } = await import("./notifications");
      const challenge = await getTodaysDailyChallenge();
      if (!challenge) return null;

      const completed = await hasUserCompletedTodaysChallenge(ctx.user.id, challenge.id);
      const streak = await getOrCreateUserStreak(ctx.user.id);

      return {
        ...challenge,
        completed,
        streak: streak?.currentStreak || 0,
      };
    }),

    complete: protectedProcedure
      .input(z.object({ challengeId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const { completeDailyChallenge } = await import("./notifications");
        return completeDailyChallenge(ctx.user.id, input.challengeId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
