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
  return res.status(200).json(playlists);
}

function getPlaylistById(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const playlist = playlists.find((playlist) => playlist.id === id);
  return res.status(200).json(playlist);
}

function updatePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  playlists[index] = req.body;
  writePlaylistsData(playlists);
  return res.status(200).json(playlists[index]);
}

function addPlaylist(req, res) {
  const playlists = getPlaylistsData();
  const newPlaylist = { id: crypto.randomUUID(), ...req.body };
  const newPlaylists = [...playlists, newPlaylist];
  writePlaylistsData(newPlaylists);
  return res.status(201).json(newPlaylist);
}

function removePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistsData();
  const updatedPlaylists = playlists.filter((playlist) => playlist.id !== id);
  writePlaylistsData(updatedPlaylists);
  return res.status(200).json({});
}

module.exports = {
  getPlaylists,
  getPlaylistById,
  updatePlaylist,
  addPlaylist,
  removePlaylist,
};
