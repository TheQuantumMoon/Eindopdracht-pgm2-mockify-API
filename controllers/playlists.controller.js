const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Joi = require("joi");

// joi schemas
const playlistSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  author: Joi.string().required(),
  visibility: Joi.string().valid("public", "private").required(),
  spotifyUrl: Joi.string().uri().required(),
}).unknown();
const playlistSchemaPlusID = playlistSchema.keys({
  id: Joi.string().uuid().required(),
});
const playlistSchemaOptional = Joi.object({
  name: Joi.string(),
  description: Joi.string(),
  author: Joi.string(),
  visibility: Joi.string().valid("public", "private"),
  spotifyUrl: Joi.string().uri(),
}).unknown();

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

// GET ------------------------------------------------------------
function getPlaylists(req, res) {
  const playlists = getPlaylistsData();
  // switch moet nog worden afgewerkt, is nog onduidelijk
  switch (req.query.sort) {
    case "asc":
      break;
    case "desc":
      playlists.reverse();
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
  const { error } = playlistSchema.validate(req.body, { abortEarly: false });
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
  const { error } = playlistSchemaPlusID.validate(req.body, {
    abortEarly: false,
  });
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
  const { error } = playlistSchemaOptional.validate(req.body, {
    abortEarly: false,
  });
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
