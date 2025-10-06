// This is a placeholder file which shows how you can access functions defined in other files.
// It can be loaded into index.html.
// You can delete the contents of the file once you have understood how it works.
// Note that when running locally, in order to open a web page which uses modules, you must serve the directory over HTTP e.g. with https://www.npmjs.com/package/http-server
// You can't open the index.html file using a file:// URL.

import { getUserIds} from "./common.mjs";
import { getData } from "./storage.mjs";
const dropdown = document.getElementById("userSelect");
let selectUserValue = "0";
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

    showAgenda(selectUserValue);
  });

  // document.querySelector("body").innerText = `There are ${users.length} users`;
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

  const userData = getData(userId)
  if(!userData || userData.length === 0){
    agendaDiv.textContent = `User ${userId} has no Agenda available. Please add new topic`;
    return;
  }
}

showAgenda(userId)
