// Request Interceptor
axios.interceptors.request.use(
    config => {
        // Log the config before modifying it
        console.log('Request Interceptor - Original Config:', config);

        // Add Authorization header if token is available
        const token = localStorage.getItem('token');
        if (token) {
            console.log('Request Interceptor - Adding Token:', token);
            config.headers.Authorization = `Bearer ${token}`;
        } else {
            console.log('Request Interceptor - No Token Found');
        }

        return config;
    },
    error => {
        // Handle request error
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
axios.interceptors.response.use(
    response => {
        // Modify response data or handle successful responses
        console.log('Response Interceptor:', response);
        return response;
    },
    error => {
        // Handle response errors
        console.error('Response Error:', error);

        // Handle global errors like authentication failure
        if (error.response && error.response.status === 401) {
            // Redirect to login or show a message
            window.location.href = 'login.html'; // Redirect to login page
        }

        return Promise.reject(error);
    }
);

function login() {
    const userName = document.getElementById("userName").value;
    const password = document.getElementById("password").value;

    axios.post('http://localhost:3000/api/login', {
        email: userName,
        password: password
    })
        .then(response => {
            // Assuming response.data contains user details and JWT token
            const { user, token } = response.data;

            // Store user details and token in local storage
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('token', token);

            showToast('Login successful. Redirecting to home page...');
            window.location.href = 'home.html';
        })
        .catch(error => {
            let errorMessage = 'Login failed. Please try again.';
            if (error.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                if (error.response.status === 401) {
                    errorMessage = 'Invalid credentials. Please try again.';
                } else if (error.response.status === 400) {
                    errorMessage = 'Missing fields. Please fill in all required fields.';
                }
            }
            console.error('Login error:', error);
            showToast(errorMessage);
        });
}

function showToast(message) {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerText = message;
    toastContainer.appendChild(toast);
    setTimeout(function () {
        toast.remove();
    }, 3000); // Remove toast after 3 seconds
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        login();
    }
}

// Optional: Add event listeners for key press
document.getElementById('userName').addEventListener('keypress', handleKeyPress);
document.getElementById('password').addEventListener('keypress', handleKeyPress);
