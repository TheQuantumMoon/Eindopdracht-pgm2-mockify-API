const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const joi = require("../schemas/playlists.schemas");

// controller helpers
function getPlaylistsData() {
  const playlistsFile = fs.readFileSync(
    path.join(__dirname, "..", "models", "playlists.json")
  );
  return JSON.parse(playlistsFile);
}
function writePlaylistsData(playlists) {
  fs.writeFileSync(
    path.join(__dirname, "..", "models", "playlists.json"),
    JSON.stringify(playlists)
  );
}
function deleteUnwantedProperties(object) {
  const wantedProperties = [];
}

// GET ------------------------------------------------------------
function getPlaylists(req, res) {
  const playlists = getPlaylistsData();
  switch (req.query.sort) {
    case "asc":
      playlists.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "desc":
      playlists.sort((a, b) => -a.name.localeCompare(b.name));
      break;
    case "":
    case undefined:
      break;
    default:
      return res.status(422).json({ error: "Invalid query parameter" });
  }
  return res.status(200).json(playlists);
}

// GET /:id ------------------------------------------------------------
function getPlaylistById(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const playlist = playlists.find((playlist) => playlist.id === id);
  // validation
  if (!playlist) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  return res.status(200).json(playlist);
}

// POST ------------------------------------------------------------
function addPlaylist(req, res) {
  // joi validation
  const { error } = joi.playlistSchema.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const playlists = getPlaylistsData();
  delete req.body.id;
  const newPlaylist = { id: crypto.randomUUID(), ...req.body };
  const newPlaylists = [...playlists, newPlaylist];
  writePlaylistsData(newPlaylists);
  return res.status(201).json(newPlaylist);
}

// PUT /:id ------------------------------------------------------------
function updatePlaylist(req, res) {
  // joi validation
  const { error } = joi.playlistSchemaPlusID.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  // validation
  if (index === -1) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  playlists[index] = req.body;
  writePlaylistsData(playlists);
  return res.status(200).json(playlists[index]);
}

// PATCH /:id ------------------------------------------------------------
function updatePlaylistProperty(req, res) {
  // joi validation
  const { error } = joi.playlistSchemaOptional.validate(req.body, joi.config);
  if (error) {
    const errors = error.details.map((detail) => detail.message);
    return res.status(400).json({ error: errors });
  }
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  // validation
  if (index === -1) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  delete req.body.id;
  playlists[index] = { ...playlists[index], ...req.body };
  writePlaylistsData(playlists);
  return res.status(200).json(playlists[index]);
}

// DELETE /:id ------------------------------------------------------------
function removePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const updatedPlaylists = playlists.filter((playlist) => playlist.id !== id);
  // validation
  if (updatedPlaylists.length === playlists.length) {
    return res.status(404).json({ error: "ID does not exist" });
  }
  writePlaylistsData(updatedPlaylists);
  return res.status(200).json({});
}

module.exports = {
  getPlaylists,
  getPlaylistById,
  addPlaylist,
  updatePlaylist,
  updatePlaylistProperty,
  removePlaylist,
};
