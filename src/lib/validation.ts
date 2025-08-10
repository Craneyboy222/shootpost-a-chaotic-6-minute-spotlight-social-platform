import Joi from 'joi';

export const userValidationSchema = Joi.object({
  username: Joi.string().min(3).max(50).required(),
  profileDecoration: Joi.string().optional(),
});

export const postValidationSchema = Joi.object({
  content: Joi.string().required(),
  user_id: Joi.number().required(),
});

export const commentValidationSchema = Joi.object({
  content: Joi.string().required(),
  post_id: Joi.number().required(),
  user_id: Joi.number().required(),
});