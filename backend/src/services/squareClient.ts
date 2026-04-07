import { SquareClient, SquareEnvironment } from 'square';
import dotenv from 'dotenv';
dotenv.config();

const environment = process.env.SQUARE_ENVIRONMENT === 'sandbox' ? SquareEnvironment.Sandbox : SquareEnvironment.Production;

export const squareClient = new SquareClient({
  token: process.env.SQUARE_ACCESS_TOKEN || '',
  environment: environment,
});
