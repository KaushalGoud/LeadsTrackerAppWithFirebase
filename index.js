import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import {  getDatabase,ref,push,onValue ,remove} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";
const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const deleteBtn = document.getElementById("delete-btn");
const ulEl = document.getElementById("ul-el");
let leads=[]
//Fire base part
//reference is the location where we push data - firebase function called ref
const firebaseConfig = {
  databaseURL: "https://leadssaverapp-default-rtdb.firebaseio.com/",
};
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const referenceInDB=ref(database,"Leads")
console.log(database);

function renderLeads(myLeads) {
  let listItems = "";
  for (let i = 0; i < myLeads.length; i++) {
    listItems += `
            <li>
                <a target='_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>
        `;
  }
  ulEl.innerHTML = listItems;
}
// Sending to firebase on click of the button
inputBtn.addEventListener("click", function () {
  push(referenceInDB,inputEl.value);
  console.log(inputEl.value);
  inputEl.value = "";
});

// Fetching from database 

//onValue runs everytime when something happens to the reference 
onValue(referenceInDB,(snapshot)=>{

let data=snapshot.val();
if(data!==null){
  leads=Object.values(data)
//   leads=Object.keys(data)
//   leads=Object.enttries(data) for both key and value
}
renderLeads(leads)
})

deleteBtn.addEventListener("click", () => {
remove(referenceInDB)
  ulEl.innerHTML ="";
});
