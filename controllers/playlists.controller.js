const { error } = require("console");
const fs = require("fs");
const path = require("path");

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

function getPlaylists(req, res) {
  const playlists = getPlaylistsData();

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

function getPlaylistById(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const playlist = playlists.find((playlist) => playlist.id === id);
  if (!playlist) {
    return res.status(404).json({});
  }
  return res.status(200).json(playlist);
}

function addPlaylist(req, res) {
  const playlists = getPlaylistsData();
  const newPlaylist = { id: crypto.randomUUID(), ...req.body };
  const newPlaylists = [...playlists, newPlaylist];
  writePlaylistsData(newPlaylists);
  return res.status(201).json(newPlaylist);
}

function updatePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  if (index === -1) {
    return res.status(404).json({});
  }
  playlists[index] = req.body;
  writePlaylistsData(playlists);
  return res.status(200).json(playlists[index]);
}

function updatePlaylistProperty(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  if (index === -1) {
    return res.status(404).json({});
  }
  playlists[index] = { ...playlists[index], ...req.body };
  writePlaylistsData(playlists);
  return res.status(200).json(playlists[index]);
}

function removePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const updatedPlaylists = playlists.filter((playlist) => playlist.id !== id);
  if (updatedPlaylists.length === playlists.length) {
    return res.status(404).json({});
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
