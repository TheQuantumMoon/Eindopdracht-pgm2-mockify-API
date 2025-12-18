const express = require("express");
const playlistsController = require("../controllers/playlists.controller");
const router = express.Router();

router.get("/", playlistsController.getPlaylists);
router.get("/:id", playlistsController.getPlaylistById);
router.put("/:id", playlistsController.updatePlaylist);
router.post("/", playlistsController.addPlaylist);
router.delete("/:id", playlistsController.removePlaylist);

module.exports = router;
