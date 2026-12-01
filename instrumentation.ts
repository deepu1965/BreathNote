// Runs once when the Next.js server starts.
export async function register() {
  // The in-process scheduler needs a long-running Node.js server (local `npm run dev` / `npm start`).
  // On Vercel, reminders are triggered by calling /api/cron/reminders on a schedule instead.
  if (process.env.NEXT_RUNTIME === "nodejs" && !process.env.VERCEL) {
    const { startReminderScheduler } = await import("./lib/reminders");
    startReminderScheduler();
  }
}
