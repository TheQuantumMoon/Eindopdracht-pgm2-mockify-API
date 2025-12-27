const fs = require("fs");
const path = require("path");

//
//Moet nog worden aangepast
//

function getTrackData() {
  const trackFile = fs.readFileSync(
    path.join(__dirname, "..", "models", "tracks.json")
  );
  return JSON.parse(trackFile);
}

function writeTrackData(track) {
  fs.writeFileSync(
    path.join(__dirname, "..", "models", "tracks.json"),
    JSON.stringify(track)
  );
}

function getTracks(req, res) {
  const tracks = getTrackData();
  return res.status(200).json(tracks);
}

function getTrackById(req, res) {
  const id = req.params.id;
  const tracks = getTrackData();
  const track = tracks.find((track) => track.id === id);
  return res.status(200).json(track);
}

function updateTrack(req, res) {
  const id = req.params.id;
  const tracks = getTrackData();
  const index = tracks.findIndex((track) => track.id === id);
  tracks[index] = req.body;
  writeTrackData(tracks);
  return res.status(200).json(tracks[index]);
}

function addTrack(req, res) {
  const tracks = getTrackData();
  const newTrack = { id: crypto.randomUUID(), ...req.body };
  const newTracks = [...tracks, newTrack];
  writeTrackData(newTracks);
  return res.status(201).json(newTrack);
}

function removeTrack(req, res) {
  const id = req.params.id;
  const tracks = getTrackData();
  const updatedTracks = tracks.filter((track) => track.id !== id);
  writeTrackData(updatedTracks);
  return res.status(200).json({});
}

module.exports = {
  getTracks,
  getTrackById,
  updateTrack,
  addTrack,
  removeTrack,
};
