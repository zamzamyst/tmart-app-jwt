exports.getItems = (req, res) => {
  const items = [
    { id: 1, name: "Laptop", price: 12000000 },
    { id: 2, name: "Mouse", price: 150000 },
    { id: 3, name: "Keyboard", price: 300000 },
  ];
  res.json({ items });
};
