const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/webhook", (req, res) => {
  const jadwal = {
    senin: [
      { waktu: "07.00-08.30", mapel: "Matematika" },
      { waktu: "08.30-10.00", mapel: "Bahasa Indonesia" }
    ],
    selasa: [
      { waktu: "07.00-08.30", mapel: "IPA" }
    ]
  };

  res.json({
    fulfillmentText: 
      "Jadwal Senin:\n" +
      "07.00–08.30 Matematika\n" +
      "08.30–10.00 Bahasa Indonesia"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server berjalan di port " + PORT);
});
