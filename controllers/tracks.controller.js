const fs = require("fs");
const path = require("path");

//
//Moet nog worden aangepast
//

function getTrackData() {
  const trackFile = fs.readFileSync(
    path.join(__dirname, "..", "models", "track.json")
  );
  return JSON.parse(trackFile);
}

function writeTrackData(track) {
  fs.writeFileSync(
    path.join(__dirname, "..", "models", "track.json"),
    JSON.stringify(track)
  );
}

function getPlaylists(req, res) {
  const playlists = getTrackData();
  return res.status(200).json(playlists);
}

function getPlaylistById(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistData();
  const playlist = playlists.find((playlist) => playlist.id === id);
  return res.status(200).json(playlist);
}

function updatePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistData();
  const index = playlists.findIndex((playlist) => playlist.id === id);
  playlists[index] = req.body;
  writePlaylistData(playlists);
  return res.status(200).json(playlists[index]);
}

function addPlaylist(req, res) {
  const playlists = getPlaylistData();
  const newPlaylist = { id: crypto.randomUUID(), ...req.body };
  const newPlaylists = [...playlists, newPlaylist];
  writePlaylistData(newPlaylists);
  return res.status(201).json(newPlaylist);
}

function removePlaylist(req, res) {
  const id = req.params.id;
  const playlists = getPlaylistData();
  const updatedPlaylists = playlists.filter((playlist) => playlist.id !== id);
  writePlaylistData(updatedPlaylists);
  return res.status(200).json({});
}

module.exports = {
  getTracks,
  getTrackById,
  updateTrack,
  addTrack,
  removeTrack,
};
