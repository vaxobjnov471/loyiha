exports.updateParent = async (req, res) => {
  try {
    const p = await Parent.findByPk(req.params.id);
    if (!p) return res.status(404).send("Parent not found");
    await p.update(req.body);
    res.status(200).send(p);
  } catch (e) { res.status(500).send(e.message); }
};

exports.deleteParent = async (req, res) => {
  try {
    const p = await Parent.findByPk(req.params.id);
    if (!p) return res.status(404).send("Parent not found");
    const d = await p.toJSON();
    await p.destroy();
    res.status(200).send(d);
  } catch (e) { res.status(500).send(e.message); }
};

exports.searchParents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");
    res.status(200).send(await Parent.findAll({
      where: {
        [Op.or]: [
          { first_name: { [Op.iLike]: `%${query}%` } },
          { last_name: { [Op.iLike]: `%${query}%` } },
          { phone_number: { [Op.iLike]: `%${query}%` } },
        ],
      },
    }));
  } catch (e) { res.status(500).send(e.message); }
};