const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

const user1 = {
  userId: 1,
  fullName: "Nguyen Van A",
  age: 26,
  position: "CEO",
};
const user2 = {
  userId: 2,
  fullName: "Tran Thi B",
  age: 22,
  position: "Developer",
};

const _users = [];
_users.push(user1);
_users.push(user2);

app.use(cors());
// Middleware to parse JSON bodies
app.use(express.json());

// Sample data
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

app.get("/", (req, res) => {
  res.send("Hello World! This is the Express server.");
});

app.get(`/status`, (req, res) => {
  res.json({ status: "OK" });
});

app.get(`/user/:id/:name`, (req, res) => {
  const userId = req.params.id;
  const userName = req.params.name;

  if (!userId || !userName) {
    return res.status(400).json({ error: "Missing parameters" });
  }

  res.json({
    success: true,
    message: "OK",
    data: { userId: userId, userName: userName },
  });
});

app.get(`/user`, (req, res) => {
  const userId = req.query.id;
  const userName = req.query.name;

  if (!userId || !userName) {
    return res.json({
      success: false,
      message: "Missing query parameters",
    });
  }

  res.json({
    success: true,
    message: "OK",
    data: { userId: userId, userName: userName },
  });
});

app.get(`/users`, (req, res) => {
  res.json({
    success: true,
    message: "OK",
    data: _users,
  });
});
// add user
app.get(`/user/add`, (req, res) => {
  const userId = req.query.id;
  const fullName = req.query.name;
  const age = req.query.age;
  const position = req.query.position;

  if (!userId || !fullName || !age || !position) {
    return res.json({
      success: false,
      message: "Missing query parameters",
    });
  }
  const newUser = {
    userId: userId,
    fullName: fullName,
    age: age,
    position: position,
  };

  if (_users.find((user) => user.userId == userId)) {
    return res.json({
      success: false,
      message: "User ID already exists",
    });
  }

  _users.push(newUser);

  res.json({
    success: true,
    message: "User added successfully",
    data: newUser,
  });
});

// GET Update data:

app.get(`/user/update`, (req, res) => {
  const userId = req.query.id;
  const fullName = req.query.name;
  const age = req.query.age;
  const position = req.query.position;

  if (!userId || !fullName || !age || !position) {
    return res.json({
      success: false,
      message: "Missing query parameters",
    });
  }

  const userIndex = _users.findIndex((user) => user.userId == userId);
  if (userIndex === -1) {
    return res.json({
      success: false,
      message: "User not found",
    });
  }

  //   _users[userIndex] = {
  //     userId: userId,
  //     fullName: fullName,
  //     age: age,
  //     position: position,
  //   };

  const userToUpdate = _users[userIndex];
  userToUpdate.fullName = fullName;
  userToUpdate.age = age;
  userToUpdate.position = position;

  return res.json({
    success: true,
    message: "User updated successfully",
    data: userToUpdate,
  });
});

// DELETE user
app.get(`/user/delete`, (req, res) => {
  const userId = req.query.id;

  if (!userId) {
    return res.json({
      success: false,
      message: "Missing query parameter: id",
    });
  }

  const userIndex = _users.findIndex((user) => user.userId == userId);
  if (userIndex === -1) {
    return res.json({
      success: false,
      message: "User not found",
    });
  }

  const deletedUser = _users.splice(userIndex, 1);

  return res.json({
    success: true,
    message: "User deleted successfully",
    data: deletedUser[0],
  });
});

app.get(`user/findbyid`, (req, res) => {
  const userId = req.query.id;

  if (!userId) {
    return res.json({
      success: false,
      message: "Missing query parameter: id",
    });
  }

  const user = _users.find((user) => user.userId == userId);
  if (!user) {
    return res.json({
      success: false,
      message: "User not found",
    });
  }

  return res.json({
    success: true,
    message: "User found successfully",
    data: user,
  });
});
