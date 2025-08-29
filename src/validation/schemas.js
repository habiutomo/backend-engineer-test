import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255).required(),
  description: Joi.string().trim().max(1000).allow(''),
  status: Joi.string().valid('pending', 'in_progress', 'completed').default('pending')
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255),
  description: Joi.string().trim().max(1000).allow(''),
  status: Joi.string().valid('pending', 'in_progress', 'completed')
}).min(1);

export const bulkUpdateSchema = Joi.object({
  taskIds: Joi.array().items(Joi.string().uuid()).min(1).required(),
  updates: Joi.object({
    status: Joi.string().valid('pending', 'in_progress', 'completed'),
    title: Joi.string().trim().min(1).max(255),
    description: Joi.string().trim().max(1000).allow('')
  }).min(1).required()
});