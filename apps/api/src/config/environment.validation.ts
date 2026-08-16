import * as Joi from 'joi';

export const environmentValidationSchema = Joi.object({
  API_PREFIX: Joi.string().default('api/v1'),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql'] })
    .required(),
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
  PORT: Joi.number().port().default(3000),
  WEB_ORIGIN: Joi.string().uri().default('http://localhost:5173'),
});
