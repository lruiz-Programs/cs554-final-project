import express, { type Express, type Request, type Response } from 'express';
import authRoutes from './auth_routes.ts';

const constructorMethod = (app: Express) => {
  app.use('/', authRoutes);

  app.use('{*splat}', (req: Request, res: Response) => {
    return res.status(404).json({
      message: 'Error 404 resource not found'
    });
  });
};

export default constructorMethod;
