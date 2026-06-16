import { Response } from 'express';

export function success<T>(res: Response, data: T, meta: object = {}): Response {
  return res.status(200).json({ success: true, data, meta });
}

export function error(
  res: Response,
  message: string,
  status: number = 500,
  errors?: { field: string; message: string }[]
): Response {
  const body: { success: boolean; error: { message: string; errors?: typeof errors } } = {
    success: false,
    error: { message },
  };
  if (errors) body.error.errors = errors;
  return res.status(status).json(body);
}
