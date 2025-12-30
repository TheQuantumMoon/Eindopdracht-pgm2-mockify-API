const express = require("express");
const playlistsController = require("../controllers/playlists.controller");
const router = express.Router();

router
  .route("/")
  .get(playlistsController.getPlaylists)
  .post(playlistsController.addPlaylist);

router
  .route("/:id")
  .get(playlistsController.getPlaylistById)
  .put(playlistsController.updatePlaylist)
  .patch(playlistsController.updatePlaylistProperty)
  .delete(playlistsController.removePlaylist);

module.exports = router;
