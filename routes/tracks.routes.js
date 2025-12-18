const express = require("express");
const trackController = require("../controllers/tracks.controller");
const router = express.Router();

router.get("/", trackController.getTracks);
router.get("/:id", trackController.getStudentById);
router.put("/:id", trackController.updateStudent);
router.post("/", trackController.addStudent);
router.delete("/:id", trackController.removeStudent);

module.exports = router;
