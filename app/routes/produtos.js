var express = require("express");
var router = express.Router();
const database = require("../../config/database");

router.post("/produtos", async (req, res) => {
  try {
    const { type } = req.body;
    const { data } = await database.from("produtos").select().eq("tipo", type);
    // .eq(nameOfProblem, idPragaOrDoenca)
    res.send(data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Erro ao buscar dados de produtos");
  }
});
module.exports = router;
