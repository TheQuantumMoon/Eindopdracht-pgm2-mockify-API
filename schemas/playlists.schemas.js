const Joi = require("joi");

// config for all joi validations
const config = { abortEarly: false, convert: false };

// POST
const playlistSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  author: Joi.string().required(),
  visibility: Joi.string().valid("public", "private").required(),
  spotifyUrl: Joi.string().uri().required(),
}).unknown();

// PUT /:id
const playlistSchemaPlusID = playlistSchema.keys({
  id: Joi.string().uuid().required(),
});

// PATCH /:id
const playlistSchemaOptional = Joi.object({
  name: Joi.string(),
  description: Joi.string(),
  author: Joi.string(),
  visibility: Joi.string().valid("public", "private"),
  spotifyUrl: Joi.string().uri(),
}).unknown();

module.exports = {
  playlistSchema,
  playlistSchemaPlusID,
  playlistSchemaOptional,
  config,
};
