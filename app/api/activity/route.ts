async function getActivity(url: string): Promise<unknown> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(6000),
    next: { revalidate: 3600 },
  })
  if (!response.ok) throw new Error("Activity unavailable")
  return response.json()
}

function calendarDays(data: unknown) {
  if (
    !data ||
    typeof data !== "object" ||
    !("contributions" in data) ||
    !Array.isArray(data.contributions)
  )
    return []
  return (data.contributions as unknown[]).slice(-182).flatMap((day) => {
    if (
      !day ||
      typeof day !== "object" ||
      !("date" in day) ||
      typeof day.date !== "string" ||
      !Number.isFinite(Date.parse(day.date)) ||
      !("level" in day) ||
      typeof day.level !== "number" ||
      !("count" in day) ||
      typeof day.count !== "number"
    )
      return []
    return [{ date: day.date, level: day.level, count: day.count }]
  })
}

function streakStats(value: unknown) {
  const stats = value as {
    totalContributions?: number
    currentStreak?: { length: number }
    longestStreak?: { length: number }
  } | null
  const total = stats?.totalContributions
  const current = stats?.currentStreak?.length
  const longest = stats?.longestStreak?.length
  if (![total, current, longest].every(Number.isFinite)) return null
  return {
    totalContributions: total,
    currentStreak: { length: current },
    longestStreak: { length: longest },
  }
}

export async function GET() {
  const [calendar, stats] = await Promise.allSettled([
    getActivity(
      "https://github-contributions-api.jogruber.de/v4/yashkhare0?y=last"
    ),
    getActivity(
      "https://github-readme-streak-stats.herokuapp.com/?user=yashkhare0&type=json"
    ),
  ])
  return Response.json({
    contributions:
      calendar.status === "fulfilled" ? calendarDays(calendar.value) : [],
    streak: stats.status === "fulfilled" ? streakStats(stats.value) : null,
  })
}
