import express from "express";
import diarysRouter from "./routes/diarysRouter";

const app = express();
app.use(express.json());
const PORT = 3000;

app.get("/ping", (_req, res) => {
  return res.send("pong");
});

app.listen(PORT, () => {
  console.log(`Server running en el puerto ${PORT}`);
});
app.use("/api/diares", diarysRouter);
