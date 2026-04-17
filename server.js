import express from 'express';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });
const app = express();

app.use(cors());

// Serve uploaded files statically
app.use('/uploads', express.static(uploadDir));

// Upload endpoint — accepts multiple files
app.post('/api/upload', upload.array('files'), (req, res) => {
  const files = req.files.map((f) => ({
    name: f.originalname,
    url: `/uploads/${f.filename}`,
  }));
  res.json({ success: true, files });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Upload server running at http://localhost:${PORT}`);
});
