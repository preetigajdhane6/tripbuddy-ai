import { Response } from "express";

export const ok = <T>(res: Response, data: T, message = "Success", status = 200) =>
  res.status(status).json({ success: true, message, data });

export const created = <T>(res: Response, data: T, message = "Created") =>
  res.status(201).json({ success: true, message, data });
