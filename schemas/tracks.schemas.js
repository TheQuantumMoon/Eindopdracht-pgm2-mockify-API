const Joi = require("joi");

// config for all joi validations
const config = { abortEarly: false, convert: false };

// POST
const trackSchema = Joi.object({
  name: Joi.string().required(),
  bpm: Joi.number().min(0).required(),
  durationSeconds: Joi.number().min(0).required(),
  yearOfRelease: Joi.number().max(new Date().getFullYear()).required(),
  artists: Joi.array().items(Joi.string().required()).required(),
  genres: Joi.array().items(Joi.string().required()).required(),
  spotifyUrl: Joi.string().uri().required(),
}).unknown();

// PUT /:id
const trackSchemaPlusID = trackSchema.keys({
  id: Joi.string().uuid().required(),
});

// PATCH /:id
const trackSchemaOptional = Joi.object({
  name: Joi.string(),
  bpm: Joi.number().min(0),
  durationSeconds: Joi.number().min(0),
  yearOfRelease: Joi.number().max(new Date().getFullYear()),
  artists: Joi.array().items(Joi.string().required()),
  genres: Joi.array().items(Joi.string().required()),
  spotifyUrl: Joi.string().uri(),
}).unknown();

module.exports = {
  trackSchema,
  trackSchemaPlusID,
  trackSchemaOptional,
  config,
};
