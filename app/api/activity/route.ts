async function getActivity(url: string) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(6000),
    next: { revalidate: 3600 },
  })
  if (!response.ok) throw new Error("Activity unavailable")
  return response.json()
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
  const days =
    calendar.status === "fulfilled" ? calendar.value?.contributions : null
  const contributions = Array.isArray(days) ? days.slice(-182) : []
  const data = stats.status === "fulfilled" ? stats.value : null
  const streak =
    Number.isFinite(data?.totalContributions) &&
    Number.isFinite(data.currentStreak?.length) &&
    Number.isFinite(data.longestStreak?.length)
      ? data
      : null
  return Response.json({ contributions, streak })
}
