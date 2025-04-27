import { Router } from "@saramorillon/http-router";
import { createReadStream } from "node:fs";
import { readdir, stat, unlink } from "node:fs/promises";
import { join } from "node:path";
import prettyBytes from "pretty-bytes";
import { settings } from "./settings.js";

const { OUT_DIR } = settings;

export const router = new Router();

router.get("/records", async (req, res) => {
  const files = await readdir(OUT_DIR);
  const records = [];
  for (const file of files) {
    const { size } = await stat(join(OUT_DIR, file));
    records.push({
      name: file,
      size: prettyBytes(size),
      href: new URL(`record/${file}`, req.baseUrl),
    });
  }
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(records));
});

router.get("/record/:id", async (req, res) => {
  const filepath = join(OUT_DIR, req.params.id);

  const exists = await stat(filepath)
    .then(() => true)
    .catch(() => false);

  if (!exists) {
    res.statusCode = 404;
    res.end();
    return;
  }

  res.setHeader("content-type", "application/octet-stream");
  res.setHeader("content-disposition", `attachment; filename="${req.params.id}"`);
  createReadStream(filepath).pipe(res);
});

router.delete("/record/:id", async (req, res) => {
  const filepath = join(OUT_DIR, req.params.id);

  const exists = await stat(filepath)
    .then(() => true)
    .catch(() => false);

  if (!exists) {
    res.statusCode = 404;
    res.end();
    return;
  }

  await unlink(filepath);

  res.writeHead(301, { Location: "/records" });
  res.end();
});

router.delete("/records", async (req, res) => {
  const files = await readdir(OUT_DIR);

  for (const file of files) {
    const tsPath = join(OUT_DIR, file);
    await unlink(tsPath);
  }

  res.writeHead(301, { Location: "/records" });
  res.end();
});
