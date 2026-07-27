const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bodyParser = require("body-parser");

const Employee = require("./models/Employee");
const User = require("./models/user");

const app = express();

// Middleware
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MongoDB Connect
mongoose.connect('mongodb://localhost:27017/EmployeeDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// ===== Authentication Routes =====

app.get("/", (req, res) => {
  res.render("login", { error: null });
});

app.get("/signup", (req, res) => {
  res.render("signup", { error: null });
});

app.post('/signup', async (req, res) => {
    const { username, password } = req.body;
    try {
        const existing = await User.findOne({ username });
        if (existing) {
            return res.send('User already exists');
        }

        const newUser = new User({ username, password });
        await newUser.save();

        res.redirect('/index');
    } catch (err) {
        console.error(err);
        res.send('Signup error');
    }
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });

        if (!user || user.password !== password) {
            return res.send('User does not exist or wrong password');
        }

        res.redirect('/index');
    } catch (err) {
        console.error(err);
        res.send('Login error');
    }
});

app.get("/index", (req, res) => {
  res.render("index");
});

// ===== Employee Routes =====

app.get("/add-employee", (req, res) => {
  res.render("addEmployee");
});

app.post("/add-employee", async (req, res) => {
  const { name, EMPID, age, joining } = req.body;
  try {
    const newEmployee = new Employee({
      name,
      EMPID,
      age,
      joining
    });
    await newEmployee.save();
    res.redirect("/view-employee");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving employee");
  }
});

app.get("/view-employee", async (req, res) => {
  const employees = await Employee.find({});
  res.render("viewEmployee", { employee: employees });
});

app.get("/edit/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).send("Employee not found");
    res.render("editEmployee", { employee });
  } catch (err) {
    res.status(500).send("Error retrieving employee");
  }
});

app.post("/update/:id", async (req, res) => {
  const { name, EMPID, age, joining } = req.body;
  try {
    await Employee.findByIdAndUpdate(req.params.id, {
      name,
      EMPID,
      age,
      joining
    });
    res.redirect("/view-employee");
  } catch (err) {
    res.status(500).send("Error updating employee");
  }
});

app.post("/delete/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.redirect("/view-employee");
  } catch (err) {
    res.status(500).send("Error deleting employee");
  }
});

app.get("/search", async (req, res) => {
  const query = req.query.query?.trim();

  if (!query) {
    return res.render("search", { employee: undefined });
  }

  try {
    const isNumeric = !isNaN(query);
    const searchCriteria = isNumeric
      ? { EMPID: Number(query) }
      : { name: { $regex: query, $options: "i" } };

    const result = await Employee.find(searchCriteria);
    res.render("search", { employee: result, query });
  } catch (err) {
    console.error("Search Error:", err);
    res.status(500).send("Internal Server Error");
  }
});


// ===== Server Start =====
app.listen(3000, () => {
  console.log("\uD83D\uDE80 Server running at http://localhost:3000");
});
