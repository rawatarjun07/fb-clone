 // Define the API URL
 const UsersUrl = "http://localhost:3000/api/users";
 const BaseUrl = "http://localhost:3000";

 /**
  * Function to fetch Users data from the API
  */
 function loadUsers() {
   // Check login status before proceeding
   checkLoginStatus();

   const xhttp = new XMLHttpRequest();

   xhttp.onload = function () {
     if (xhttp.status === 200) {
       renderUsers(JSON.parse(xhttp.responseText));
     } else {
       console.error("Error fetching Users data:", xhttp.statusText);
     }
   };

   xhttp.onerror = function () {
     console.error("Error fetching Users data");
   };

   xhttp.open("GET", UsersUrl);
   xhttp.send();
 }

 /**
  * Function to render users data in the table
  * @param {Array} users - Array of User objects
  */
 function renderUsers(users) {
   const elUserDetailsBody = document.getElementById("user-details-body");
   elUserDetailsBody.innerHTML = ""; // Clear existing data

   users.forEach(user => {
     const row = document.createElement("tr");
     row.innerHTML = `
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.id}</td>
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.firstname}</td>
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.surname}</td>
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.email}</td>
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.birthdate}</td>
       <td style="cursor: pointer; transition: background-color 0.3s ease;"
           onmouseover="this.style.backgroundColor='#efecec';"
           onmouseout="this.style.backgroundColor='#f4f4f4';"
           class="show-dialog" onclick="showDialog(${user.id})">${user.gender}</td>
     `;
     elUserDetailsBody.appendChild(row);
   });
 }

 // Function to fetch address from backend server
 function getAddress(latitude, longitude) {
   const url = `${BaseUrl}/location?lat=${latitude}&lng=${longitude}`;
   fetch(url)
     .then(response => response.json())
     .then((location) => {
       renderLocation(location);
     })
     .catch(error => console.error('Error fetching address:', error));
 }

 function renderLocation(location) {
   document.getElementById('address').textContent = location.address;
 }

 // logout function
 function logout() {
   localStorage.removeItem('currentUser'); // Clear login status
   window.location.href = 'login.html'; // Redirect to login page
 }

 // Event listener for search input
 const searchInput = document.getElementById('searchInput');
 if (searchInput) {
   searchInput.addEventListener('input', function () {
     searchUsers(searchInput.value.toLowerCase());
   });
 }

 // Function to filter users based on search input
 function searchUsers(searchText) {
   const rows = document.querySelectorAll("#user-details-body tr");

   rows.forEach(row => {
     const firstName = row.cells[1].textContent.toLowerCase();
     const surname = row.cells[2].textContent.toLowerCase();
     const email = row.cells[3].textContent.toLowerCase();

     if (firstName.includes(searchText) || surname.includes(searchText) || email.includes(searchText)) {
       row.style.display = "";
     } else {
       row.style.display = "none";
     }
   });
 }

 document.addEventListener('DOMContentLoaded', function () {
   // Load users when the page loads
   loadUsers();

   // Check if there's a query parameter for userId
   const urlParams = new URLSearchParams(window.location.search);
   const userId = urlParams.get('userId');

   if (userId) {
     showDialog(parseInt(userId)); // Parse userId to integer before passing
   }
 });

 // Example function to check login status
 function checkLoginStatus() {
   const currentUser = JSON.parse(localStorage.getItem('currentUser'));
   if (!currentUser) {
     window.location.href = 'login.html';
   }
 }

 const backdrop = document.getElementById('backdrop');

 function showDialog(userId) {
   // Simulate fetching user data based on userId
   let user = {};



   // Build dialog content dynamically
   const dialogContent = `
     <dialog class="my-Dialog" id="myDialog">
       <button style="cursor: pointer;" class="close-btn" id="closeDialogButton" onclick="closeDialog()">X</button>
       <h1 style="border-bottom: 1px solid black; margin-top: 3%; ">User details</h1>
       <div style="display: flex;">
         <img style="border-radius: 50%;" src="${user.profileImageUrl}" alt="" height="33%" width="33%">
         <table>
           <tr>
             <th>First Name</th>
             <td>${user.firstName}</td>
           </tr>
           <tr>
             <th>Surname</th>
             <td>${user.surname}</td>
           </tr>
           <tr>
             <th>Email</th>
             <td>${user.email}</td>
           </tr>
           <tr>
             <th>Date of Birth</th>
             <td>${user.birthdate}</td>
           </tr>
           <tr>
             <th>Gender</th>
             <td>${user.gender}</td>
           </tr>
         </table>
       </div>
     </dialog>
   `;

   // Insert dialog content into the container
   document.getElementById('dialogContainer').innerHTML = dialogContent;

   // Show dialog and backdrop
   const dialog = document.getElementById('myDialog');
   dialog.showModal();
 }

 function closeDialog() {
   const dialog = document.getElementById('myDialog');
   dialog.close();
   backdrop.style.display = 'none';
 }

 function renderInitialsCircle(currentUser) {
  if (currentUser && currentUser.firstname && currentUser.surname) {
    const initials = `${currentUser.firstname.charAt(0)}${currentUser.surname.charAt(0)}`.toUpperCase();
    const initialsCircle = document.getElementById('initials-circle').innerHTML=initials;
    
  
    
  } else {
    console.error('Invalid currentUser object:', currentUser);
  }
  function initials(){
    initials.addEventListener('click', function() {
      const dropdownContent = document.getElementById('dropdown-content');
      dropdownContent.classList.toggle('show'); // Toggle visibility of dropdown
    });
  }
}
function checkLoginStatus() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    window.location.href = 'login.html';
  } else {
    renderInitialsCircle(currentUser); // Render initials circle for logged-in user
  }
}
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
console.log(currentUser);
