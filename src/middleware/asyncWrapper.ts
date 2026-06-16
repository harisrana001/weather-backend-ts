import { Request, Response, NextFunction, RequestHandler } from 'express';

function asyncWrapper(fn: (req: Request, res: Response, next: NextFunction) => Promise<void>): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}

export default asyncWrapper;
