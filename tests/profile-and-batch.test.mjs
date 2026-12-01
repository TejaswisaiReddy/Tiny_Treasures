import assert from "node:assert/strict";
import test from "node:test";
import { defaultProfile, parseProfile } from "../src/lib/profile.ts";
import { parseBatch, sampleBatch } from "../src/lib/batch-listing.ts";
import { allProducts, productImageSrc } from "../src/lib/products.ts";
import { colorBackground } from "../src/lib/colors.ts";
import { filterOptions } from "../src/lib/product-filters.ts";
import { conditionTone, displayBrand, normalizeCondition } from "../src/lib/listing-presentation.ts";

test("profile edits round-trip while invalid stored profiles fall back safely", () => {
  const edited = { ...defaultProfile, name: "Sam", children: [] };
  assert.deepEqual(parseProfile(JSON.stringify(edited)), edited);
  for (const raw of [null, "broken", "null", JSON.stringify({ ...edited, name: " " }), JSON.stringify({ ...edited, children: [{ nickname: 3 }] })]) {
    assert.deepEqual(parseProfile(raw), defaultProfile);
  }
});

test("batch storage preserves incomplete drafts and item-specific brands and condition", () => {
  const items = structuredClone(sampleBatch);
  items[0].draft.brand = "Reima";
  items[0].draft.condition = "Good";
  items[1].draft.price = "";
  assert.deepEqual(parseBatch(JSON.stringify(items)), items);
  assert.deepEqual(parseBatch("[]"), []);
});

test("batch restore rejects oversized batches, duplicate IDs, and unsafe photo sources", () => {
  assert.throws(() => parseBatch(JSON.stringify([...sampleBatch, ...sampleBatch])));
  assert.throws(() => parseBatch(JSON.stringify([sampleBatch[0], sampleBatch[0]])));
  for (const src of ["javascript:alert(1)", "https://unknown.example/photo.png", "data:image/svg+xml;base64,abc"]) {
    assert.throws(() => parseBatch(JSON.stringify([{ ...sampleBatch[0], photo: { ...sampleBatch[0].photo, src } }])));
  }
  assert.throws(() => parseBatch(JSON.stringify([{ ...sampleBatch[0], draft: { title: "Missing fields" } }])));
});

test("brand labels preserve identity and distinguish missing brands from unbranded items", () => {
  assert.equal(displayBrand(" h & m "), "H&M");
  assert.equal(displayBrand("  Zara   Kids "), "Zara Kids");
  assert.equal(displayBrand("Unbranded"), "Unbranded");
  assert.equal(displayBrand(" "), "Brand not specified");
  assert.equal(displayBrand(), "Brand not specified");
});

test("condition labels keep their name and use the right colour group", () => {
  for (const label of filterOptions.conditions) assert.equal(normalizeCondition(label), label);
  for (const label of ["Excellent", "Very good", "Like new"]) assert.equal(conditionTone(label), conditionTone("Good"));
  // New, good, used, worn and not chosen yet each have their own colour.
  assert.equal(new Set(["New with tags", "Good", "Used", "Worn but loved", ""].map(conditionTone)).size, 5);
  for (const label of filterOptions.conditions) assert.ok(allProducts.some(product => product.condition === label), label);
  for (const product of allProducts) assert.ok(filterOptions.conditions.includes(product.condition), product.id);
});

test("colour circles match known names and stay hidden for unknown ones", () => {
  assert.equal(colorBackground("Navy"), colorBackground(" navy "));
  assert.equal(colorBackground("Navy and red"), "conic-gradient(#1f2a52 0% 50%, #d62828 50% 100%)");
  assert.ok(colorBackground("Multicolour"));
  for (const value of [undefined, "", "Not specified", "constructor"]) assert.equal(colorBackground(value), undefined);
  for (const product of allProducts) if (product.color) assert.ok(colorBackground(product.color), product.id);
});

test("each product has one record, and batch samples match it", () => {
  assert.equal(new Set(allProducts.map(product => product.id)).size, allProducts.length);
  assert.equal(new Set(allProducts.map(product => product.name)).size, allProducts.length);
  const photos = allProducts.map(productImageSrc).filter(Boolean);
  assert.equal(new Set(photos).size, photos.length);
  for (const id of ["hm-jumpsuit", "wooden-blocks"]) {
    const product = allProducts.find(item => item.id === id);
    const sample = sampleBatch.find(item => item.draft.title === product.name);
    assert.ok(sample, id);
    assert.equal(Number(sample.draft.price), product.price);
    assert.equal(sample.draft.condition, product.condition);
    assert.equal(sample.draft.size || "One size", product.size);
    assert.equal(sample.draft.color || undefined, product.color);
    assert.equal(sample.photo.src, productImageSrc(product));
  }
});
