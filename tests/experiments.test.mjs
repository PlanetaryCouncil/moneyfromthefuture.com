import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

// _data/experiments.yml is a flat list of "- key: value" records; parse just enough to check it.
function experiments() {
  const out = [];
  for (const line of read("_data/experiments.yml").split("\n")) {
    const m = line.match(/^(-\s+|\s+)(\w+):\s*(.*)$/);
    if (!m) continue;
    if (m[1].startsWith("-")) out.push({});
    out[out.length - 1][m[2]] = m[3].trim();
  }
  return out;
}

test("every experiment has a page and a preview image on disk", () => {
  const list = experiments();
  assert.ok(list.length > 0, "no experiments listed");
  for (const e of list) {
    for (const key of ["title", "url", "image", "blurb"]) assert.ok(e[key], `${e.title || "?"} missing ${key}`);
    assert.match(e.url, /^\/experiments\/[a-z0-9-]+\/$/);
    assert.ok(fs.existsSync(path.join(ROOT, e.url, "index.html")), `no page for ${e.url}`);
    assert.ok(fs.existsSync(path.join(ROOT, "images", e.image)), `missing image ${e.image}`);
  }
});

test("footer links the experiments strip and nav entry", () => {
  const footer = read("_layouts/default.html").match(/<footer[\s\S]*?<\/footer>/)[0];
  assert.match(footer, /class="footer-experiments"/);
  assert.match(footer, /site\.data\.experiments/);
  assert.match(footer.match(/<nav class="footer-nav"[\s\S]*?<\/nav>/)[0], />Experiments</);
});

test("self-signed artwork still hashes to its painted signature", () => {
  const file = path.join(ROOT, "experiments/self-signed-artwork/singularity-studio.fdbf223d.png");
  const data = fs.readFileSync(file);
  const digest = crypto.createHash("sha256").update(data).digest("hex");
  const m = data.toString("latin1").match(/tEXtSignature\0([0-9a-f]+)/);
  assert.ok(m, "PNG has no Signature text chunk");
  assert.equal(m[1], "fdbf223d");
  assert.ok(digest.startsWith(m[1]), `sha256 ${digest} no longer starts with ${m[1]} — the file was modified`);
});

test("every local image an experiment page references exists", () => {
  for (const e of experiments()) {
    const html = read(path.join(e.url, "index.html"));
    for (const [, file] of html.matchAll(/\{\{ base \}\}([\w.-]+)/g)) {
      assert.ok(fs.existsSync(path.join(ROOT, e.url, file)), `${e.url} references missing ${file}`);
    }
  }
});

const BTC_PAGE = "experiments/i-could-be-yours-for-1-night/index.html";
const BTC_ADDRESS = "1GEnesisReVCQG641yERVQgStUvqH6S9U2";

test("1 BTC experiment uses the official title and avoids sats price copy", () => {
  const page = read(BTC_PAGE);
  const title = "I could be yours for 1 night, the price is 1 BTC";
  assert.match(page, new RegExp(`title: "${title}"`));
  assert.match(page, new RegExp(`<span>title</span><span>${title}</span>`));
  assert.match(read("_data/experiments.yml"), new RegExp(`title: ${title}`));
  assert.doesNotMatch(page, /Priced In Bitcoin, Offered In Sats/);
  assert.doesNotMatch(page, /Offers in sats/);
});

test("1 BTC experiment is paid directly, not through the Scarce City auction", () => {
  const page = read(BTC_PAGE);
  assert.doesNotMatch(page, /scarce\.city/i);
  assert.doesNotMatch(page, /Make an offer/i);
  assert.match(page, new RegExp(`btc_address = '${BTC_ADDRESS}'`));
  assert.match(page, /'bitcoin:' \| append: btc_address \| append: '\?amount=1&/);
  assert.match(page, /href="#pay">Pay 1 BTC</);
  assert.match(page, /id="pay"/);
  assert.match(page, /data-copy-btc/);
  // The visibly highlighted address must spell the real one.
  const shown = page.match(/<code class="pay-address"[^>]*>([\s\S]*?)<\/code>/)[1].replace(/<[^>]+>/g, "");
  assert.equal(shown, BTC_ADDRESS);
});

test("payment address is a valid Bitcoin address (Base58Check), so a typo can't lose funds", () => {
  const ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let n = 0n;
  for (const c of BTC_ADDRESS) {
    const i = ALPHABET.indexOf(c);
    assert.ok(i >= 0, `invalid base58 character ${c}`);
    n = n * 58n + BigInt(i);
  }
  let hex = n.toString(16);
  if (hex.length % 2) hex = `0${hex}`;
  const leadingZeros = BTC_ADDRESS.match(/^1*/)[0].length;
  const bytes = Buffer.concat([Buffer.alloc(leadingZeros), Buffer.from(hex, "hex")]);
  assert.equal(bytes.length, 25, "P2PKH address must decode to 25 bytes");
  const sha = (b) => crypto.createHash("sha256").update(b).digest();
  const checksum = sha(sha(bytes.subarray(0, 21))).subarray(0, 4);
  assert.ok(checksum.equals(bytes.subarray(21)), "address checksum does not match");
});
