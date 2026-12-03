import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const defaultLayout = read("_layouts/default.html");
const indexHtml = read("index.html");
const artworkLayout = read("_layouts/artwork.html");
const basket = read("investment-art/basket.html");
const artViewer = read("art-viewer.js");
const shopScript = read("shop.js");
const shopCss = read("shop.css");

// ---- header ----
const header = defaultLayout.match(/<header[\s\S]*?<\/header>/)[0];

test("header keeps the basket link with a live count", () => {
  assert.match(header, /basket-nav-link/);
  assert.match(header, /data-basket-count/);
  assert.match(header, /basket-nav-dot/);
});

test("header exposes the currency selector", () => {
  assert.match(header, /data-currency-select/);
  for (const code of ["USD", "EUR", "GBP"]) {
    assert.match(header, new RegExp(`<option value="${code}">${code}</option>`));
  }
});

test("header no longer carries the About/Policies/Social/Blog nav links", () => {
  for (const label of ["About Us", "Policies", "Social", "Blog"]) {
    assert.doesNotMatch(header, new RegExp(`>${label}<`), `header still links to ${label}`);
  }
});

test("header surfaces the Experiments menu link", () => {
  assert.match(header, /class="nav-link"[^>]*href="\{\{ '\/experiments\/' \| relative_url \}\}"/);
  assert.match(header, />Experiments</);
});

// ---- homepage hero slideshow ----
test("hero carousel offers fullscreen and a speed slider", () => {
  const hero = indexHtml.match(/<div class="hero-carousel"[\s\S]*?data-hero-progress><\/span>\s*<\/div>\s*<\/div>/)[0];
  assert.match(hero, /data-hero-fullscreen/);
  assert.match(hero, /class="hero-carousel-speed"/);
  assert.match(hero, /type="range"[^>]*data-hero-speed/);
  assert.match(hero, /data-hero-speed-label/);
});

test("shop script wires hero fullscreen and live speed control", () => {
  assert.match(shopScript, /\[data-hero-fullscreen\]/);
  assert.match(shopScript, /\[data-hero-speed\]/);
  assert.match(shopScript, /requestFullscreen/);
  assert.match(shopScript, /fullscreenchange/);
  assert.match(shopScript, /let intervalMs/); // interval must be reassignable for the slider
});

// ---- footer social (first-class) ----
test("footer lists all five social channels with icons", () => {
  const footer = defaultLayout.match(/<footer[\s\S]*?<\/footer>/)[0];
  for (const href of [
    "twitter.com/moneyFromThe",
    "t.me/moneyFTF",
    "instagram.com/moneyfromthefuture",
    "tiktok.com/@marsrobertson",
    "primal.net/p/nprofile"
  ]) {
    assert.ok(footer.includes(href), `footer missing social link ${href}`);
  }
  const icons = footer.match(/class="social-icon"/g) || [];
  assert.equal(icons.length, 5, "expected 5 inline social icons");
});

test("footer nav has About/Policies/Blog but not Social", () => {
  const footerNav = defaultLayout.match(/<nav class="footer-nav"[\s\S]*?<\/nav>/)[0];
  assert.match(footerNav, />About Us</);
  assert.match(footerNav, />Policies</);
  assert.match(footerNav, />Blog</);
  assert.doesNotMatch(footerNav, />Social</);
});

test("default layout loads the shop script as a module", () => {
  assert.match(defaultLayout, /<script type="module"[^>]*shop\.js/);
});

test("default layout exposes Open Graph and Twitter preview cards", () => {
  for (const tag of [
    "og:title",
    "og:site_name",
    "og:description",
    "og:url",
    "og:image",
    "og:image:alt"
  ]) {
    assert.match(defaultLayout, new RegExp(`<meta property="${tag}"`), `missing ${tag}`);
  }
  for (const name of [
    "twitter:card",
    "twitter:site",
    "twitter:creator",
    "twitter:title",
    "twitter:description",
    "twitter:image"
  ]) {
    assert.match(defaultLayout, new RegExp(`<meta name="${name}"`), `missing ${name}`);
  }
  assert.match(defaultLayout, /summary_large_image/);
  assert.match(defaultLayout, /page\.preview_image \| default: page\.image/);
  assert.match(defaultLayout, /social_image_url/);
  assert.match(defaultLayout, /social_description_extra/);
});

// ---- artwork page ----
test("artwork page wires the 3D viewer with progressive textures", () => {
  assert.match(artworkLayout, /id="ppc-wrap"/);
  assert.match(artworkLayout, /data-art-texture=/);
  assert.match(artworkLayout, /data-art-preview=/);
  assert.match(artworkLayout, /three\.min\.js/);
  assert.match(artworkLayout, /art-viewer\.js/);
});

test("artwork page has side prev/next pager arrows", () => {
  assert.match(artworkLayout, /class="artwork-pager"/);
  assert.match(artworkLayout, /pager-prev/);
  assert.match(artworkLayout, /pager-next/);
});

test("artwork page add-to-basket button carries all dataset fields", () => {
  for (const attr of ["data-add-to-basket", "data-id=", "data-slug=", "data-title=", "data-image=", "data-price="]) {
    assert.ok(artworkLayout.includes(attr), `artwork layout missing ${attr}`);
  }
});

test("artwork page supports in-person releases without basket controls", () => {
  assert.match(artworkLayout, /{% if page\.in_person_sale %}/);
  assert.match(artworkLayout, /page\.availability_notice/);
  assert.match(artworkLayout, /{% else %}[\s\S]*data-add-to-basket/);
});

test("artwork page keeps the full-resolution source link disabled", () => {
  assert.match(
    artworkLayout,
    /{% comment %}[\s\S]*Full-resolution source link intentionally disabled[\s\S]*{% endcomment %}/,
  );
});

test("artwork page renders author description through markdownify for links", () => {
  assert.match(artworkLayout, /page\.description_author \| markdownify/);
});

test("artwork page renders description_ai_v2 and description_ai through markdownify", () => {
  assert.match(artworkLayout, /page\.description_ai_v2 \| markdownify/);
  assert.match(artworkLayout, /page\.description_ai \| markdownify/);
  assert.match(artworkLayout, /story-body-secondary/);
  assert.match(defaultLayout, /page\.description_ai_v2 \| default: page\.description_ai/);
});

// ---- basket / checkout ----
test("basket posts to the real Formspree form, not the placeholder", () => {
  assert.match(basket, /formspree\.io\/f\/mzdqwgby/);
  assert.doesNotMatch(basket, /formspree\.io\/f\/email@/);
});

test("basket delivery fields are hidden carriers (captured from PayPal)", () => {
  for (const id of ["name", "email", "street-address", "city", "postcode", "country"]) {
    assert.match(basket, new RegExp(`id="${id}"[^>]*type="hidden"`), `${id} should be a hidden field`);
  }
});

test("basket has the PayPal container and order status hooks", () => {
  assert.match(basket, /id="paypal-button-container"/);
  assert.match(basket, /data-paypal-client-id=/);
  assert.match(basket, /data-order-status/);
});

test("PayPal SDK uses cached currency-specific namespaces", () => {
  assert.match(shopScript, /const namespace = `paypal\$\{currency\}`/);
  assert.match(shopScript, /const paypalSdkPromises = new Map\(\)/);
  assert.match(shopScript, /paypalSdkPromises\.has\(namespace\)/);
  assert.match(shopScript, /paypalSdkPromises\.set\(namespace, sdkPromise\)/);
  assert.match(shopScript, /script\.setAttribute\("data-namespace", namespace\)/);
  assert.match(shopScript, /Keep loaded PayPal SDK namespaces cached/);
  assert.doesNotMatch(shopScript, /\bpaypalSdkCurrency\b/);
});

test("PayPal card checkout sits on a readable light panel", () => {
  assert.match(shopCss, /\.paypal-smart-buttons\s*{[\s\S]*background:\s*rgba\(255,\s*247,\s*234,\s*0\.96\)/);
  assert.match(shopCss, /\.paypal-smart-buttons\s*{[\s\S]*color:\s*#111111/);
  assert.match(shopCss, /\.paypal-smart-buttons iframe\s*{\s*color-scheme:\s*light;\s*}/);
});

test("success state summarizes the purchased order instead of clearing UI copy", () => {
  assert.match(shopScript, /Paid: \$\{count\}/);
  assert.match(shopScript, /\$\{item\.quantity === 1 \? "print" : "prints"\} purchased/);
  assert.match(shopScript, /clearBasket\.hidden = isShowingPurchasedOrder/);
  assert.match(shopScript, /setPaymentSuccessVisible\(true\);\s*renderBasket\(\);/);
  assert.doesNotMatch(basket, /data-success-lines/);
  assert.doesNotMatch(basket, /data-success-summary/);
  assert.doesNotMatch(basket, /data-success-total/);
  assert.doesNotMatch(shopScript, /Basket cleared after payment\./);
});

// ---- art viewer behaviour ----
test("art-viewer loads preview first then upgrades to full-res", () => {
  assert.match(artViewer, /data-art-texture/);
  assert.match(artViewer, /data-art-preview/);
  assert.match(artViewer, /PREVIEW/);
  assert.match(artViewer, /FULL/);
});

test("art-viewer guards on WebGL and THREE availability", () => {
  assert.match(artViewer, /WebGL/i);
  assert.match(artViewer, /typeof THREE/);
});

test("shop script forwards the order to Formspree over fetch", () => {
  assert.match(shopScript, /function sendOrderEmail/);
  assert.match(shopScript, /fetch\(orderForm\.action/);
  assert.match(shopScript, /extractDeliveryFromPayPal/);
});

test("footer has the newsletter / contact form wired to Formspree", () => {
  assert.match(defaultLayout, /class="footer-newsletter"/);
  assert.match(defaultLayout, /id="newsletter-form"/);
  assert.match(defaultLayout, /action="\{\{ site\.newsletter_form_url \}\}"/);
  assert.match(defaultLayout, /name="email"[^>]*type="email"|type="email"[^>]*name="email"/);
  assert.match(defaultLayout, /name="message"/); // optional contact message
  assert.match(defaultLayout, /name="_gotcha"/); // spam honeypot
});

test("shop script wires the newsletter submit handler", () => {
  assert.match(shopScript, /function initNewsletter/);
  assert.match(shopScript, /initNewsletter\(\)/);
});
