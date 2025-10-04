const db = require("../db/orders.db");

const listDesc = async (_req, res) => {
  try {
    res.send(await db.getOrdersDesc());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

module.exports = { listDesc };
