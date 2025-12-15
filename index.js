const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(
    '<h1 style="color: pink; font-size: 10rem; text-align: center;">Wie dit leest is een cutie ^^</h1> <img style="height: 500px; margin-left: 50vw; transform: translateX(-50%);" src="https://www.iphotography.com/wp-content/uploads/2020/08/Worlds-15-Most-Iconic-Portraits-by-iPhotography.com-10.jpg">'
  );
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
