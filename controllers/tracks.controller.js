// Imports the needed modules
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const joi = require("../schemas/tracks.schemas");

/**
 * Gets tracks.json and parses it as an array of objects
 * @returns {object[]}
 */
function getTracksData() {
  const trackFile = fs.readFileSync(
    path.join(__dirname, "..", "models", "tracks.json"),
  );
  return JSON.parse(trackFile);
}

/**
 * Writes an array of objects to tracks.json
 * @param {object[]} playlists
 */
function writeTracksData(track) {
  fs.writeFileSync(
    path.join(__dirname, "..", "models", "tracks.json"),
    JSON.stringify(track),
  );
}

/**
 * Sorts the given tracks based on the given query params
 * @param {object[]} playlists
 * @param {object} queries
 * @returns {object[]}
 */
function sortByQuery(tracks, queries) {
  const trackProperties = [
    "name",
    "bpm",
    "durationSeconds",
    "yearOfRelease",
    "artists",
    "genres",
    "spotifyUrl",
  ]; // no id
  for (const query in queries) {
    const queryValue = String(queries[query]).toLowerCase();
    if (query === "sort") {
      switch (queryValue) {
        case "asc":
          tracks.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "desc":
          tracks.sort((a, b) => -a.name.localeCompare(b.name));
      }
    }
    if (trackProperties.includes(query)) {
      tracks = tracks.filter((track) =>
        Array.isArray(track[query])
          ? track[query].some((track) =>
              String(track).toLowerCase().includes(queryValue),
            )
          : String(track[query]).toLowerCase().includes(queryValue),
      );
    }
  }
  return tracks;
}

// GET ------------------------------------------------------------------------------------
/**
 * Responds to a GET request by returning an (sorted) array of tracks from tracks.json
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
function getTracks(req, res) {
  const tracks = getTracksData();
  const queries = { ...req.query };
  const sortedAndFilteredTracks = sortByQuery(tracks, queries);
  return res.status(200).json(sortedAndFilteredTracks);
}

// GET /:id------------------------------------------------------------------------------------
/**
 * Responds to a GET /:id request by returning a track based on the given id from tracks.json + error handling (404)
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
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

// POST ------------------------------------------------------------------------------------
/**
 * Responds to a POST request by adding the request body to tracks.json
 * and returning the newly added track + (joi) error handling (400)
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
function addTrack(req, res) {
  // joi validation
  const { error, value } = joi.trackSchema.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const tracks = getTracksData();
  const newTrack = { id: crypto.randomUUID(), ...value };
  const newTracks = [...tracks, newTrack];
  writeTracksData(newTracks);
  return res.status(201).json(newTrack);
}

// PUT /:id ------------------------------------------------------------------------------------
/**
 * Responds to a PUT /:id request by replacing the track with the given id in tracks.json
 * with the request body and returning the newly added track + (joi) error handling (400, 404)
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
function updateTrack(req, res) {
  // joi validation
  const { error, value } = joi.trackSchema.validate(req.body, joi.config);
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
  tracks[index] = { ...tracks[index], ...value };
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

// PATCH /:id ------------------------------------------------------------------------------------
/**
 * Responds to a PATCH /:id request by replacing attributes of the track with the te given id in tracks.json
 * by the given attributes in de request body and returning the changed track + (joi) error handling (400, 404)
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
function updateTrackProperty(req, res) {
  // joi validation
  const { error, value } = joi.trackSchemaOptional.validate(
    req.body,
    joi.config,
  );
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
  tracks[index] = { ...tracks[index], ...value };
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

// DELETE /:id ------------------------------------------------------------------------------------
/**
 * Removes the track with the given id from tracks.json
 * @param {Request} req
 * @param {Response} res
 * @returns {Response}
 */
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
