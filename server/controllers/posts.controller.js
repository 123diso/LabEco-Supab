const db = require("../db/posts.db");

const searchTutorial = async (_req, res) => {
  try {
    res.send(await db.searchPostsByTitleTutorial());
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
};

module.exports = { searchTutorial };
