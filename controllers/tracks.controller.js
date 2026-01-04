const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Joi = require("joi");

// joi schemas
const trackSchema = Joi.object({
  name: Joi.string().required(),
  bpm: Joi.number().min(0).required(),
  durationSeconds: Joi.number().min(0).required(),
  yearOfRelease: Joi.number().max(new Date().getFullYear()).required(),
  artists: Joi.array().items(Joi.string().required()).required(),
  genres: Joi.array().items(Joi.string().required()).required(),
  spotifyUrl: Joi.string().uri().required(),
}).unknown();
const trackSchemaPlusID = trackSchema.keys({
  id: Joi.string().uuid().required(),
});
const trackSchemaOptional = Joi.object({
  name: Joi.string(),
  bpm: Joi.number().min(0),
  durationSeconds: Joi.number().min(0),
  yearOfRelease: Joi.number().max(new Date().getFullYear()),
  artists: Joi.array().items(Joi.string().required()),
  genres: Joi.array().items(Joi.string().required()),
  spotifyUrl: Joi.string().uri(),
}).unknown();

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
  // switch moet nog worden afgewerkt, is nog onduidelijk
  switch (req.query.sort) {
    case "asc":
      break;
    case "desc":
      tracks.reverse();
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
  const { error } = trackSchema.validate(req.body, { abortEarly: false });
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
  const { error } = trackSchemaPlusID.validate(req.body, { abortEarly: false });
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
  const { error } = trackSchemaOptional.validate(req.body, {
    abortEarly: false,
  });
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
