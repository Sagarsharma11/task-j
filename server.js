import express from "express";
import fs from "fs";
import path from "path";
import XLSX from "xlsx";
import cors from "cors";

const app = express();
app.use(cors());

const EXCEL_FILE = path.join(process.cwd(), "jobs.xlsx"); // Your Excel file in root

app.get("/api/jobs", (req, res) => {
  try {
    if (!fs.existsSync(EXCEL_FILE)) return res.json([]);

    const workbook = XLSX.readFile(EXCEL_FILE);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet); // converts to array of objects
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to read Excel file" });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
