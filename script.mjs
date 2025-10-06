// This is a placeholder file which shows how you can access functions defined in other files.
// It can be loaded into index.html.
// You can delete the contents of the file once you have understood how it works.
// Note that when running locally, in order to open a web page which uses modules, you must serve the directory over HTTP e.g. with https://www.npmjs.com/package/http-server
// You can't open the index.html file using a file:// URL.

localStorage.clear(); // clears all saved fake data for testing(This should be deleted after add topic h )

import { getUserIds } from "./common.mjs";
import { getData, addData } from "./storage.mjs";
const dropdown = document.getElementById("userSelect");
let selectUserValue = "0";

const form = document.getElementById("topicForm");
const topicInput = document.getElementById("topicInput");
const dateInput = document.getElementById("dateInput");

window.onload = function () {
  const users = getUserIds();
  // Call function to fill dropdown
  fillDropdownUser(users);
  // Add event listener to dropdown to get selected value
  dropdown.addEventListener("change", function () {
    selectUserValue = this.value;
    document.getElementById(
      "resultLabel"
    ).innerText = `Selected user is: User ${selectUserValue}`;

    showAgenda(selectUserValue); //shows agenda for selected user
  });

  // document.querySelector("body").innerText = `There are ${users.length} users`;

  //set default date to today:
  dateInput.valueAsDate = new Date();

  //adding listener to submit the form
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    addTopic(selectUserValue);
  });

};
// Function to fill dropdown with user ids
function fillDropdownUser(users) {
  users.forEach((user) => {
    let option = document.createElement("option");
    option.text = `User ${user} `;
    option.value = user;
    dropdown.add(option);
  });


}

// --------Function to Show Agenda----------


function showAgenda(userId) {
  const agendaDiv = document.getElementById("agenda");
  agendaDiv.innerHTML = "";

  //check if agenda is available and display message if no agenda available
  const userData = getData(userId);
  if (!userData || userData.length === 0) {
    agendaDiv.textContent = `User ${userId} has no Agenda available. Please add new topic`;
    return;
  }

  //Sort topics by next review date. The earliest date first
  userData.sort((a, b) => new Date(a.date) - new Date(b.date));

  // to filter UPCOMING dates
  const today = new Date();
  const upcoming = userData.filter((item)=> new Date(item.date).setHours(0,0,0,0) >= today.setHours(0,0,0,0)); // EXPLAIN

  //loop through each topic and display them.
  upcoming.forEach((topic) => { // EXPLAIN
    const div = document.createElement("div");
    div.textContent = `Topic: ${topic.topic} | Revision Date: ${startDateFormat(
      topic.date
    )}`;
    agendaDiv.appendChild(div);
  });

  //formats start date (dd/mm/yyyy)
  function startDateFormat(dateString) {
    const date = new Date(dateString);
    return `${date.getDate()}/ ${date.getMonth() + 1} / ${date.getFullYear()}`;
  }
}

//----Fake data for testing functionality---------
  addData("1", [
    { topic: "JavaScript Loops", startDate: "2025-10-05" },
    { topic: "Functions", startDate: "2025-10-13" },
  ]);

// --- function to add topic --------
function addTopic(userId){
  const topic = topicInput.value.trim();
  const startDate = new Date(dateInput.value);
  
  // validation controls before submit
  if (!userId || userId === '0'){
    alert("Please select user.")
    return;
  }
  if (!topic || isNaN(startDate)){
    alert("Please enter a valid topic and date.")
  }

  //calculate dates
  const revisionDates = calculateRevisionDates(startDate);
  // include the start date on the agenda.
  const allDates = [startDate, ...revisionDates];

  // create array of objects
  const newEntries = allDates.map((date) => ({
    topic,date:date.toISOString().split("T")[0],
  }));
  //storing
  addData(userId,newEntries);
  // clearing...
  topicInput.value = "";
  dateInput.valueAsDate = new Date();
  // rendering...
  showAgenda(userId)
}
 // --- date calculation functions ------
 function calculateRevisionDates(startDate){
  return [ 
    addDays(startDate, 7),
    addMonths(startDate, 1),
    addMonths(startDate, 3),
    addMonths(startDate, 6),
    addYears(startDate, 1),
  ]
 }

 function addDays(date, days) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate()+ days);
  return newDate;
 }
 
 function addMonths(date,months){
  const newDate = new Date(date);
  newDate.setMonth(newDate.getMonth()+ months)
  return newDate;
 }
 function addYears(date, years){
  const newDate = new Date(date);
  newDate.setFullYear(newDate.getFullYear()+ years);
  return newDate;
 }