

function signup() {
  const user = getSignupFormUser();

  if (!user) {
    showToast("Please fill all the fields");
    return;
  }

  if (userExists(user.email)) {
    showToast("User already exists");
    return;
  }

  saveUser(user);
}     


/**
 * Get the values of user from signup form
 * @returns {{firstname, surname, email, password, birthdate, gender}}
 */
function getSignupFormUser() {
  const firstname = document.getElementById('firstname').value;
  const surname = document.getElementById('surname').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const birthdate = document.getElementById('birthdate').value;
  const birthmonth = document.getElementById('birthmonth').value;
  const birthyear = document.getElementById('birthyear').value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value;

  if (!firstname || !surname || !email || !password) {
    return null;
  } else {
    const user = {
      firstname: firstname,
      surname: surname,
      email: email,
      password: password,
      birthdate: `${birthyear}-${birthmonth}-${birthdate}`,
      gender: gender
    };

    return user;
  }
}

/**
 * Check if a user with the given email already exists
 * @param {string} email 
 * @returns {boolean}
 */
function userExists(email) {
  let users = JSON.parse(localStorage.getItem('users')) || [];
  return users.some(user => user.email === email);
}

/**
 * Save user by sending data to Node.js server
 * @param {{firstname, surname, email, password, birthdate, gender}} user 
 */

async function saveUser(user) {
  try {
    const response = await fetch('http://localhost:3000/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      throw new Error('Failed to save user on server');
    }

    console.log('User saved on server:', user);
    showToast('User registered successfully!', true);

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);

  } catch (error) {
    console.error('Error saving user:', error);
    showToast('Failed to register user. Please try again later.', false);
  }
}


const BaseUrl = "http://localhost:3000";


/**
 * Show toast message
 * @param {string} message
 * @param {boolean} [success=false]
 */
function showToast(message, success = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${success ? 'success' : 'error'}`;
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
