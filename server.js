require("dotenv").config();
const cors = require("cors");
const express = require("express");
const app = express();
const connectDB = require("./db/stablish");
const multer = require("multer");
const cookieParser = require("cookie-parser");
const postModel = require("./models/post");
const userModel = require("./models/user");

const PORT = process.env.PORT || 3000;
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const uploadImg = require("./services/image");




app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

const upload = multer({ storage: multer.memoryStorage() });

connectDB();


app.post("/signup", async (req, res) => {

  const user = req.body.username;
  const password = req.body.password;

  console.log(user, password);

  if (!user || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const data = {
    username: user,
    password: await bcrypt.hash(password, 10)
  };
  await userModel.create(data);
  const token = jwt.sign({ id: data._id }, process.env.JWT_SECRET);
  res.cookie("token", token)
  res.json({ message: "Success" })

});


app.post("/login", async (req, res) => {

  const user = req.body.username;
  const password = req.body.password;

  if (!user || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const data = await userModel.findOne({ username: user });

  if (!data) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, data.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: data._id }, process.env.JWT_SECRET);

  res.cookie("token",token);

  res.json({ message: "Login successful" });

});

app.get("/", (req, res) => {
  res.send("lww;leeeelo bbrld!");
});


app.post("/post", upload.single("image"), async (req, res) => {
  const b = req.body;
  const title = b.title;
  const content = b.content;
  const image = req.file;

  const token = req.cookies.token;


  if (!token) {
    res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }


  const result = await uploadImg(image);

  await postModel.create({
    title: title,
    content: content,
    imageUrl: result.url
  })

  res.status(200).json({
    message: "Post created successfully",
    data: {
      title: title,
      content: content,
      imageUrl: result.url
    }
  });

})


app.get("/get-posts", async (req, res) => {
  const posts = await postModel.find();
  res.status(200).json({ results: posts });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

