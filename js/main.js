let singers = [
 {
   name: "Ariana Grande",
   bestSong: "Off the Table",
   hometown: "Boca Raton, Florida",
   dob: "06/26/1993"
 },
 {
   name: "Sabrina Claudio",
   bestSong: "As Long As You're Asleep",
   hometown: "Miami, Florida",
   dob: "09/19/1996"
 },
 {
   name: "Rett Madison",
   bestSong: "Don't Know Better Til You Do",
   hometown: "West Virginia, United States",
   dob: "01/29/2001"
 },
 {
   name: "Billie Eilish",
   bestSong: "The Greatest",
   hometown: "Los Angeles, California",
   dob: "12/18/2001"
 },
 {
   name: "Adele",
   bestSong: "All I Ask",
   hometown: "London, United Kingdom",
   dob: "05/05/1988"
 }
];
function showSingers() {
 let tableBody = document.getElementById("singers-table");
 for (let i = 0; i < singers.length; i++) {
   let row = document.createElement("tr");
   let nameCell = document.createElement("td");
   let songCell = document.createElement("td");
   let homeCell = document.createElement("td");
   let dobCell = document.createElement("td");
   nameCell.textContent = singers[i].name;
   songCell.textContent = singers[i].bestSong;
   homeCell.textContent = singers[i].hometown;
   dobCell.textContent = singers[i].dob;
   row.appendChild(nameCell);
   row.appendChild(songCell);
   row.appendChild(homeCell);
   row.appendChild(dobCell);
   tableBody.appendChild(row);
 }
}
window.onload = showSingers;