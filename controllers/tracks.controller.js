const fs = require("fs");
const path = require("path");

//
//Moet nog worden aangepast
//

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

function getTracks(req, res) {
  const tracks = getTracksData();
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

function getTrackById(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const track = tracks.find((track) => track.id === id);
  if (!track) {
    return res.status(404).json({});
  }
  return res.status(200).json(track);
}

function addTrack(req, res) {
  const tracks = getTracksData();
  const newTrack = { id: crypto.randomUUID(), ...req.body };
  const newTracks = [...tracks, newTrack];
  writeTracksData(newTracks);
  return res.status(201).json(newTrack);
}

function updateTrack(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const index = tracks.findIndex((track) => track.id === id);
  if (index === -1) {
    return res.status(404).json({});
  }
  tracks[index] = req.body;
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

function updateTrackProperty(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const index = tracks.findIndex((track) => track.id === id);
  if (index === -1) {
    return res.status(404).json({});
  }
  tracks[index] = { ...tracks[index], ...req.body };
  writeTracksData(tracks);
  return res.status(200).json(tracks[index]);
}

function removeTrack(req, res) {
  const id = req.params.id;
  const tracks = getTracksData();
  const updatedTracks = tracks.filter((track) => track.id !== id);
  if (updatedTracks.length === tracks.length) {
    return res.status(404).json({});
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
