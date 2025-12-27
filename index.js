const express = require("express");
const playlistsRoutes = require("./routes/playlists.routes");
const tracksRoutes = require("./routes/tracks.routes");

const app = express();
const port = 3000;

app.use(express.json());

app.use("/playlists", playlistsRoutes);
app.use("/tracks", tracksRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
