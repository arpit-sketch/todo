import serverless from "serverless-http";
import connectDB from "../src/db/database.js";
import { app } from "../src/app.js";

let isConnected = false;

const connectDatabase = async () => {
  if (!isConnected) {
    await connectDB();
    isConnected = true;
  }
};

export default async function handler(req, res) {
  await connectDatabase();
  return serverless(app)(req, res);
}