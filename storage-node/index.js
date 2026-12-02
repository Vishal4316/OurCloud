import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT;
const DATA_DIR = process.env.DATA_DIR;

// SAVE a file:  PUT /pieces/aman-app/vid_1/chunk_1
app.put('/pieces/:cloud/:video/:file', (req, res) => {
  const { cloud, video, file } = req.params;
  const folder = path.join(DATA_DIR, cloud, video);
  fs.mkdirSync(folder, { recursive: true });

  // req is a stream: bytes arrive little by little, and we pipe them into a file.
  const output = fs.createWriteStream(path.join(folder, file));
  req.pipe(output);

  output.on('finish', () => res.status(201).json({ saved: file }));
});

// READ a file back:  GET /pieces/aman-app/vid_1/chunk_1
app.get('/pieces/:cloud/:video/:file', (req, res) => {
  const { cloud, video, file } = req.params;
  res.sendFile(path.resolve(DATA_DIR, cloud, video, file));
});

app.listen(PORT, () => console.log(`Storage node running on port ${PORT}`));