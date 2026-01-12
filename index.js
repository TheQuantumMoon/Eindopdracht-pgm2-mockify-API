/*
 * Vragen aan Karel:
 * Bij de PATCH methode, mag de gebruiker meerdere properties aanpassen of is er maar 1 toegelaten per keer?
 */

const express = require("express");
const app = express();
const port = 3000;

const playlistsRoutes = require("./routes/playlists.routes");
const tracksRoutes = require("./routes/tracks.routes");

app.use(express.json());

app.use("/playlists", playlistsRoutes);
app.use("/tracks", tracksRoutes);

app.listen(port, () => {
  console.log(`Mockify🎶 listening on port ${port}`);
});
