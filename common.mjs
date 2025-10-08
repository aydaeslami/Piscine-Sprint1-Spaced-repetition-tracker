export function getUserIds() {
  return ["1", "2", "3", "4", "5"];
}
export function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
}
export function calculateRevisionDates(startDate) {
  return [
    addDays(startDate, 7),
    addMonths(startDate, 1),
    addMonths(startDate, 3),
    addMonths(startDate, 6),
    addYears(startDate, 1),
  ].map(d => d.toISOString().split("T")[0]);
}

export function addMonths(date, months) {
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth() + months);
  return newDate;
}
export function addYears(date, years) {
  const newDate = new Date(date);
  newDate.setFullYear(newDate.getFullYear() + years);
  return newDate;
}