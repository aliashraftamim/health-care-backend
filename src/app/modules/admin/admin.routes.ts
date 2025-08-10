import { NextFunction, Request, Response, Router } from "express";
import { z } from "zod";
import { AnyZodObject } from "./../../../../node_modules/zod/src/v3/types";
import { admin_controller } from "./admin.controller";

const router = Router();

// Schema for request body
const updateSchema = z.object({
  body: z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

// Middleware to validate body
const validateRequest =
  (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
      });
      return next();
    } catch (error) {
      next(error);
    }
  };

// Use POST for body validation
router.post("/", validateRequest(updateSchema), admin_controller.getAdmin);

export const admin_routes = router;
