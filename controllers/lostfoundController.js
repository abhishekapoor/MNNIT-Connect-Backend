const LostFound = require("../models/lostfound");

exports.getItems = async (req, res) => {
  const items = await LostFound.find().sort({ createdAt: -1 });
  res.json(items);
};

exports.createItem = async (req, res) => {
  const item = new LostFound({
    ...req.body,
    imageUrl: req.file.path,
    postedBy: req.user.id
  });
  await item.save();
  res.json({ message: "Item posted successfully" });
};
