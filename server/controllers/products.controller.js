const db = require("../db/products.db");

const listAll = async (_req, res) => {
  try {
    res.send(await db.getAllProducts());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

const cheaperThan50 = async (_req, res) => {
  try {
    res.send(await db.getProductsCheaperThan50());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

const expensiveElectronics = async (_req, res) => {
  try {
    res.send(await db.getExpensiveElectronics());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

const page = async (req, res) => {
  try {
    const limit = Number(req.query.limit ?? 10);
    const offset = Number(req.query.offset ?? 0);
    res.send(await db.getProductsPage(limit, offset));
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

const byUser = async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (!Number.isInteger(userId)) {
      return res.status(400).send({ error: "userId debe ser numérico" });
    }
    res.send(await db.getProductsByUser(userId));
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

module.exports = { listAll, cheaperThan50, expensiveElectronics, page, byUser };
