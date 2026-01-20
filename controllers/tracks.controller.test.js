const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  getTracks,
  getTrackById,
  addTrack,
  updateTrack,
  updateTrackProperty,
  removeTrack,
} = require("./tracks.controller");

describe("getTracks", () => {
  it("should return an array of 20 tracks", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => getTracks());
  });
});

describe("getTrackById", () => {
  it("should return track with the given id", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => getTrackById());
  });
});

describe("addTrack", () => {
  it("should return the added track", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => addTrack());
  });
});

describe("updateTrack", () => {
  it("should return the updated track", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => updateTrack());
  });
});

describe("updateTrackProperty", () => {
  it("should return the updated track", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => updateTrackProperty());
  });
});

describe("removeTrack", () => {
  it("should return an empty object", () => {
    // Arrange
    // Act
    // Assert
  });
  it("should throw an error if...", () => {
    assert.throws(() => removeTrack());
  });
});
