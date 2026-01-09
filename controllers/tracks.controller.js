const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const joi = require("../schemas/tracks.schemas");

// controller helpers
function getTracksData() {
  const trackFile = fs.readFileSync(
    path.join(__dirname, "..", "models", "tracks.json")
  );
  return JSON.parse(trackFile);
}
function writeTracksData(track) {
  fs.writeFileSync(
    path.join(__dirname, "..", "models", "tracks.json"),
    JSON.stringify(track)
  );
}

// GET ------------------------------------------------------------
function getTracks(req, res) {
  const tracks = getTracksData();
  switch (req.query.sort) {
    case "asc":
      tracks.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "desc":
      tracks.sort((a, b) => -a.name.localeCompare(b.name));
      break;
    case "":
    case undefined:
      break;
    default:
      return res.status(422).json({ error: "Invalid query parameter" });
  }
  return res.status(200).json(tracks);
}

// GET /:id ------------------------------------------------------------
function getTrackById(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const track = tracks.find((track) => track.id === id);
  // validation
  if (!track) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  return res.status(200).json(track);
}

// POST ------------------------------------------------------------
function addTrack(req, res) {
  // joi validation
  const { error } = joi.trackSchema.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const tracks = getTracksData();
  delete req.body.id;
  const newTrack = { id: crypto.randomUUID(), ...req.body };
  const newTracks = [...tracks, newTrack];
  writeTracksData(newTracks);
  return res.status(201).json(newTrack);
}

// PUT /:id ------------------------------------------------------------
function updateTrack(req, res) {
  // joi validation
  const { error } = joi.trackSchemaPlusID.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const id = req.params.id;
  const tracks = getTracksData();
  const index = tracks.findIndex((track) => track.id === id);
  // validation
  if (index === -1) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  tracks[index] = req.body;
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

// PATCH /:id ------------------------------------------------------------
function updateTrackProperty(req, res) {
  // joi validation
  const { error } = joi.trackSchemaOptional.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const id = req.params.id;
  const tracks = getTracksData();
  const index = tracks.findIndex((track) => track.id === id);
  // validation
  if (index === -1) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  delete req.body.id;
  tracks[index] = { ...tracks[index], ...req.body };
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

// DELETE /:id ------------------------------------------------------------
function removeTrack(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const updatedTracks = tracks.filter((track) => track.id !== id);
  // validation
  if (updatedTracks.length === tracks.length) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  writeTracksData(updatedTracks);
  return res.status(200).json({});
}

module.exports = {
  getTracks,
  getTrackById,
  addTrack,
  updateTrack,
  updateTrackProperty,
  removeTrack,
};
