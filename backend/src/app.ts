import express from "express";
import cors from "cors";
import costsRoute from "./routes/costs.route.ts"
import suggestionsRouter from "./routes/suggestions.route.ts"
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

//Routes
app.use('/api/costs', costsRoute);
app.use('/api/suggestions', suggestionsRouter)

//Health Check
app.get("/", (_, res) => {
  res.json({ok:true})
})

//Error handler
app.use((err: any, _req: any, res:any, _next:any) => {
  console.error(err.stack);
  res.status(500).json({error: 'something broke'})
})


export default app;