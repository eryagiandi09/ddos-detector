const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Koneksi MongoDB
mongoose.connect("mongodb://localhost:27017/ddosDetector", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Skema dan Model
const LogSchema = new mongoose.Schema({
  ip: String,
  desc: String,
  scanDuration: String, // ubah dari Number ke String
  timestamp: { type: Date, default: Date.now },
});

const Log = mongoose.model("Log", LogSchema);

// Fungsi bantu: konversi ms ke "Xs Yms"
function formatDuration(ms) {
  const seconds = Math.floor(ms / 1000);
  const milliseconds = ms % 1000;
  return `${seconds}s ${milliseconds}ms`;
}

// Endpoint untuk menyimpan log
app.post("/api/logs", async (req, res) => {
  const { ip, description, duration } = req.body;

  if (!ip || !description) {
    return res.status(400).json({ message: "IP dan deskripsi wajib diisi." });
  }

  try {
    let durationStr = "0s 0ms";

    if (typeof duration === "number") {
      durationStr = formatDuration(duration); // misal: 11644 -> "11s 644ms"
    } else if (typeof duration === "string") {
      durationStr = duration; // sudah dalam bentuk "11s 644ms"
    }

    const newLog = new Log({
      ip,
      desc: description,
      scanDuration: durationStr,
    });

    await newLog.save();
    res.status(201).json({ message: "Log berhasil disimpan ke MongoDB." });
  } catch (error) {
    console.error("Error saat menyimpan log:", error);
    res.status(500).json({ message: "Gagal menyimpan log." });
  }
});

// Endpoint opsional: mendapatkan semua log
app.get("/api/logs", async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil log." });
  }
});

app.listen(PORT, () => {
  console.log(`✅️ Server Connected in http://localhost:${PORT}`);
});
