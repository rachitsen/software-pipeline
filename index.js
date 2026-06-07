import express from "express";

const app = express();

const port = process.env.PORT || 8000;

app.get("/", (req, res) => {
  return res.json({ message: "This Code will be going Live" });
});

app.listen(port, () => {
  console.log("Server is listening at 8000");
});
