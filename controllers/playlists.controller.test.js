const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  getPlaylists,
  getPlaylistById,
  addPlaylist,
  updatePlaylist,
  updatePlaylistProperty,
  removePlaylist,
} = require("./playlists.controller");

describe("getPlaylists", () => {
  it("should return an array of 20 playlists", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => getPlaylists());
  });
});

describe("getPlaylistById", () => {
  it("should return a playlist with the given id", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => getPlaylistById());
  });
});

describe("addPlaylist", () => {
  it("should return the added playlist", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => addPlaylist());
  });
});

describe("updatePlaylist", () => {
  it("should return the updated playlist", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => updatePlaylist());
  });
});

describe("updatePlaylistProperty", () => {
  it("should return the updated playlist", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => updatePlaylistProperty());
  });
});

describe("removePlaylist", () => {
  it("should return an empty object", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => removePlaylist());
  });
});
