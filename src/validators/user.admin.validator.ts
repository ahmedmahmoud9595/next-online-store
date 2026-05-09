import Joi from "joi";

export const adminUserUpdateValidation = Joi.object({
  userId: Joi.string().required(),
  role: Joi.string().valid("admin", "customer"),
  isActive: Joi.boolean(),
});
