const express = require("express");
const cors = require("cors");

const paymentRoutes = require("./routes/payments");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/payments", paymentRoutes);

app.get("/", (req, res) => {
  res.send("JiBiFlow Payment API Running");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});