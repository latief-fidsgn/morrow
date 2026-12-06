type Hours = { days: string[]; opens: string; closes: string }

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Pure: is the café open at `minutes` past midnight on `day` (e.g. "Monday")? Returns the badge text. */
export function openStatus(hours: Hours[], day: string, minutes: number) {
  const today = hours.find((h) => h.days.includes(day))
  if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes))
    return { open: true, label: `Lagi buka · tutup ${today.closes.replace(':', '.')}` }
  const opensAt = (today && minutes < toMinutes(today.opens) ? today : hours[0]).opens
  return { open: false, label: `Lagi tutup · buka ${opensAt.replace(':', '.')}` }
}

/** Current weekday and minutes-since-midnight in the given IANA time zone. */
export function nowIn(timeZone: string, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { day: get('weekday'), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}
