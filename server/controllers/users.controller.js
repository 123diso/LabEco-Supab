const db = require("../db/users.db");

const listPublic = async (_req, res) => {
  try {
    res.send(await db.getUsersPublic());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

module.exports = { listPublic };
