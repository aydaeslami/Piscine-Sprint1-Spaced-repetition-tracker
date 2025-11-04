export function getUserIds() {
  return ["1", "2", "3", "4", "5"];
}

//---------sort topic by next review date. Earliest date first-----------
export function sortTopicsByDate(userData){
 return userData.sort((a,b) => new Date(a.date) - new Date(b.date))
}

//NB: Always use UTC format to calculate dates so that day light savings does not affect the time calculation.
export function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setUTCDate(newDate.getUTCDate() + days);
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
  newDate.setUTCMonth(newDate.getUTCMonth() + months);
  return newDate;
}
export function addYears(date, years) {
  const newDate = new Date(date);
  newDate.setUTCFullYear(newDate.getUTCFullYear() + years);
  return newDate;
}
