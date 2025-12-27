const express = require("express");
const trackController = require("../controllers/tracks.controller");
const router = express.Router();

router.get("/", trackController.getTracks);
router.get("/:id", trackController.getTrackById);
router.put("/:id", trackController.updateTrack);
router.post("/", trackController.addTrack);
router.delete("/:id", trackController.removeTrack);

module.exports = router;
