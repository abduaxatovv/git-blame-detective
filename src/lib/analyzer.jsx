const DAY_NAMES = [
  "Yakshanba",
  "Dushanba",
  "Seshanba",
  "Chorshanba",
  "Payshanba",
  "Juma",
  "Shanba",
];

const LATE_NIGHT_WORDS = ["fix", "fixed", "fixes", "oops", "tuzat", "again", "finally", "ugh"];
const PANIC_WORDS = ["urgent", "asap", "hotfix", "critical", "broke", "revert", "rollback"];
const VAGUE_WORDS = ["update", "changes", "stuff", "wip", "misc", "tweak"];

function hourOf(dateStr) {
  return new Date(dateStr).getHours();
}

function dayOf(dateStr) {
  return new Date(dateStr).getDay();
}

function isLateNight(hour) {
  return hour >= 0 && hour < 5;
}

function wordHits(message, list) {
  const lower = message.toLowerCase();
  return list.some((w) => lower.includes(w));
}

// Asosiy tahlil: commit ro'yxatidan "dossiye" yasaydi.
export function buildCase(repo, commits, contributors, languages) {
  const total = commits.length;
  if (total === 0) {
    return null;
  }

  const hourBuckets = new Array(24).fill(0);
  const dayBuckets = new Array(7).fill(0);
  const authorCounts = new Map();
  let lateNightCount = 0;
  let panicCount = 0;
  let vagueCount = 0;
  let fixCount = 0;
  let longestMessage = "";
  let shortestRealMessage = "";
  let mergeCount = 0;
  let weekendCount = 0;

  for (const c of commits) {
    const date = c.commit?.author?.date;
    const message = c.commit?.message?.split("\n")[0] ?? "";
    const authorName =
      c.author?.login || c.commit?.author?.name || "Noma'lum";

    if (date) {
      const h = hourOf(date);
      const d = dayOf(date);
      hourBuckets[h] += 1;
      dayBuckets[d] += 1;
      if (isLateNight(h)) lateNightCount += 1;
      if (d === 0 || d === 6) weekendCount += 1;
    }

    authorCounts.set(authorName, (authorCounts.get(authorName) || 0) + 1);

    if (wordHits(message, PANIC_WORDS)) panicCount += 1;
    if (wordHits(message, VAGUE_WORDS)) vagueCount += 1;
    if (wordHits(message, LATE_NIGHT_WORDS)) fixCount += 1;
    if (message.toLowerCase().startsWith("merge")) mergeCount += 1;

    if (message.length > longestMessage.length) longestMessage = message;
    if (
      message.length > 0 &&
      (shortestRealMessage === "" || message.length < shortestRealMessage.length) &&
      !message.toLowerCase().startsWith("merge")
    ) {
      shortestRealMessage = message;
    }
  }

  const peakHour = hourBuckets.indexOf(Math.max(...hourBuckets));
  const peakDayIdx = dayBuckets.indexOf(Math.max(...dayBuckets));
  const topAuthors = [...authorCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count, share: Math.round((count / total) * 100) }));

  const verdicts = buildVerdicts({
    total,
    lateNightCount,
    panicCount,
    vagueCount,
    fixCount,
    mergeCount,
    weekendCount,
    peakHour,
    peakDayIdx,
    topAuthors,
  });

  return {
    repoName: repo.full_name,
    description: repo.description,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    openIssues: repo.open_issues_count,
    createdAt: repo.created_at,
    pushedAt: repo.pushed_at,
    sampleSize: total,
    languages: Object.keys(languages || {}).slice(0, 5),
    peakHour,
    peakDay: DAY_NAMES[peakDayIdx],
    hourBuckets,
    dayBuckets: dayBuckets.map((count, i) => ({ day: DAY_NAMES[i], count })),
    lateNightPct: Math.round((lateNightCount / total) * 100),
    panicPct: Math.round((panicCount / total) * 100),
    vaguePct: Math.round((vagueCount / total) * 100),
    weekendPct: Math.round((weekendCount / total) * 100),
    mergePct: Math.round((mergeCount / total) * 100),
    topAuthors,
    longestMessage,
    shortestRealMessage,
    verdicts,
  };
}

// "Ayb" muhrlarini — eng yorqin xarakter xususiyatlarini tanlaydi.
function buildVerdicts(stats) {
  const verdicts = [];

  if (stats.lateNightCount / stats.total > 0.15) {
    verdicts.push({
      title: "Tungi kodlovchi",
      detail: `Commitlarning ${Math.round((stats.lateNightCount / stats.total) * 100)}% i tun yarmidan keyin (00:00–05:00) qilingan.`,
      severity: "high",
    });
  }

  if (stats.panicCount / stats.total > 0.08) {
    verdicts.push({
      title: "Yong'in o'chiruvchi",
      detail: `"urgent", "hotfix", "revert" kabi so'zlar ${Math.round((stats.panicCount / stats.total) * 100)}% commitda uchraydi — bu yerda tinch hayot yo'q.`,
      severity: "high",
    });
  }

  if (stats.vagueCount / stats.total > 0.12) {
    verdicts.push({
      title: "Sirli xabarlar ustasi",
      detail: `"update", "stuff", "wip" kabi hech narsa aytmaydigan commit izohlari ${Math.round((stats.vagueCount / stats.total) * 100)}% ni tashkil qiladi.`,
      severity: "medium",
    });
  }

  if (stats.weekendCount / stats.total > 0.2) {
    verdicts.push({
      title: "Hafta oxiri ishqibozi",
      detail: `Commitlarning ${Math.round((stats.weekendCount / stats.total) * 100)}% i shanba-yakshanba kunlari qilingan. Dam olish kuni yo'q ekan.`,
      severity: "medium",
    });
  }

  if (stats.topAuthors[0] && stats.topAuthors[0].share > 60) {
    verdicts.push({
      title: "Yolgiz qahramon",
      detail: `${stats.topAuthors[0].name} barcha commitlarning ${stats.topAuthors[0].share}% ini yozgan — qolganlari faqat tomosha qiladi.`,
      severity: "high",
    });
  } else if (stats.topAuthors.length >= 4) {
    verdicts.push({
      title: "Jamoaviy ish",
      detail: `Yuk ${stats.topAuthors.length}+ kishi orasida taqsimlangan — hech kim yolgiz qolmagan.`,
      severity: "low",
    });
  }

  if (stats.fixCount / stats.total > 0.25) {
    verdicts.push({
      title: "Abadiy tuzatuvchi",
      detail: `Commitlarning ${Math.round((stats.fixCount / stats.total) * 100)}% i "fix" so'zi bilan boshlanadi — birinchi marta to'g'ri qilish qiyin ekan.`,
      severity: "medium",
    });
  }

  if (verdicts.length === 0) {
    verdicts.push({
      title: "Tartibli fuqaro",
      detail: "Bu repo aybsiz: izchil ish vaqti, aniq commit izohlari, vahima yo'q. Zerikarli, lekin maqtovga loyiq.",
      severity: "low",
    });
  }

  return verdicts;
}
