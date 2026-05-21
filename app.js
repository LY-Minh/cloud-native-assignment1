const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
// test 
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
// for context, let us do a user registration 
let users = [];

// registration endpoint
app.post('/register', (req, res) => {
  const { username, password } = req.body; // get username and password from request body
  users.push({ username, password }); // push the object literal to the users array
  console.log('Registered users:', users); // log the users array to the console for verification
  res.status(201).json('User registered successfully'); // send a response back to the client
});

// login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body; // get username and password from request body
  const user = users.find(u => u.username === username && u.password === password); // find the user in the users array 
  if (user) {
    res.status(200).json('Login successful'); // if user is found, send a success response
  } else {
    res.status(401).json('Invalid credentials'); // if user is not found, send an unauthorized response
  }
});

// search endpoint 
app.get('/search', (req, res) => {
  const { query } = req.query; // get the search query from the request query parameters
  const results = users.filter(u => u.username.includes(query)); // filter the users array to find users whose username includes the search query
  res.status(200).json(results); // send the search results back to the client
});

// user profile update endpoint
app.put('/update-profile', (req, res) => {
  const { username, newUsername} = req.body; // get the current username and new username from the request body
  const user = users.find(u => u.username === username); // find the user in the users array based on the current username
  if (user) {
    user.username = newUsername || user.username; // update the username if a new username is provided, otherwise keep the current username
    res.status(200).json('Profile updated successfully'); // send a success response back to the client
  } else {
    res.status(404).json('User not found'); // if user is not found, send a not found response
  }
});

// delete user endpoint
app.delete('/delete-user', (req, res) => { 
    const { username } = req.body; // get the username from the request body
    const userIndex = users.findIndex(u => u.username === username); // find the index of the user in the users array based on the username
    if (userIndex !== -1) {
        users.splice(userIndex, 1); // remove the user from the users array
        res.status(200).json('User deleted successfully'); // send a success response back to the client
    } else {
        res.status(404).json('User not found'); // if user is not found, send a not found response
    }
});