import express from "express";

const router = express.Router();

router.get("/", (_req, res) => {
  //Rutas de entradas
  res.send("get all diarys");
});

router.post("/", (_req, res) => {
  res.send("saving a diary");
});

export default router;
