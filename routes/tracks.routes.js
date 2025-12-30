const express = require("express");
const tracksController = require("../controllers/tracks.controller");
const router = express.Router();

router
  .route("/")
  .get(tracksController.getTracks)
  .post(tracksController.addTrack);

router
  .route("/:id")
  .get(tracksController.getTrackById)
  .put(tracksController.updateTrack)
  .patch(tracksController.updateTrackProperty)
  .delete(tracksController.removeTrack);

module.exports = router;
