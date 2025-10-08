export function getUserIds() {
  return ["1", "2", "3", "4", "5"];
}
export function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
}