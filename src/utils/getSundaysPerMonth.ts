export default function getSundaysPerMonth(year: number, month: number) {
  const sundays = []
  const date = new Date(year, month, 1)
  while (date.getMonth() === month) {
    if (date.getDay() === 0) {
      sundays.push(new Date(date))
    }
    date.setDate(date.getDate() + 1)
  }
  return sundays
}