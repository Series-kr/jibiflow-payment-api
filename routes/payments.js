const express = require("express");

const router = express.Router();

let payments = [];

router.post("/create", (req, res) => {

  const { name, amount, phone } = req.body;

  const payment = {
    id: Date.now(),
    name,
    amount,
    phone
  };

  payments.push(payment);

  res.json({
    message: "Payment recorded",
    payment
  });

});

router.get("/all", (req, res) => {
  res.json(payments);
});

module.exports = router;