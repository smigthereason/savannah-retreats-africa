import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const source = (path) => readFileSync(new URL(path, root), "utf8");

// This contact module intentionally uses plain JavaScript-compatible syntax.
// Loading its actual exports this way keeps these checks usable on Node 20+
// without a dependency install or a Next.js/Sanity environment.
const config = source("lib/business-contact.ts");
const { businessContact, socialLinks } = await import(
  "data:text/javascript;base64," + Buffer.from(config).toString("base64")
);

const approvedSocials = {
  Instagram: "https://www.instagram.com/savannah_retreats_africa/",
  TikTok: "https://www.tiktok.com/@savannahretreatsafrica",
  Facebook: "https://www.facebook.com/share/1A18ci7U5x/",
  Threads: "https://www.threads.com/@savannah_retreats_africa",
};

test("approved telephone is the same in display, E.164 and tel formats", () => {
  assert.equal(businessContact.phone, "+1 (509) 638-5729");
  assert.equal(businessContact.phoneE164, "+15096385729");
  assert.equal(businessContact.phoneHref, "tel:+15096385729");
  assert.equal(businessContact.phone.replace(/[^+\d]/g, ""), businessContact.phoneE164);
});

test("official email is unchanged", () => {
  assert.equal(businessContact.email, "info@savannahretreatsafrica.com");
});

test("only the four supplied social links are present", () => {
  assert.equal(socialLinks.length, 4);
  assert.deepEqual(Object.fromEntries(socialLinks.map(({ label, href }) => [label, href])), approvedSocials);
  for (const { href } of socialLinks) {
    const url = new URL(href);
    assert.equal(url.protocol, "https:");
    assert.equal(url.search, "");
    assert.equal(url.hash, "");
  }
});

test("the shared social links are actual accessible, safe external anchors", () => {
  const component = source("components/shared/SocialLinks.tsx");
  assert.match(component, /socialLinks\.map/);
  assert.match(component, /href=\{href\}/);
  assert.match(component, /target="_blank"/);
  assert.match(component, /rel="noopener noreferrer"/);
  assert.match(component, /aria-label=\{/);
  assert.match(component, /focus-visible:outline/);
});

test("footer and contact page both use the reusable social links", () => {
  assert.match(source("components/Landing-Page/Footer.tsx"), /<SocialLinks tone="dark"/);
  assert.match(source("components/Contact/ContactSection.tsx"), /<SocialLinks tone="light"/);
  assert.doesNotMatch(source("components/Landing-Page/Footer.tsx"), /"X", "YouTube"/);
});

test("all website reservation displays resolve to one phone configuration", () => {
  const data = source("lib/data.ts");
  assert.equal((data.match(/phone: businessContact\.phone,/g) || []).length, 2);
  assert.equal((data.match(/phoneHref: businessContact\.phoneHref,/g) || []).length, 2);
  for (const file of [
    "components/Landing-Page/Footer.tsx",
    "components/Landing-Page/Intro.tsx",
    "components/Landing-Page/CTABooking.tsx",
    "components/Landing-Page/Navbar.tsx",
    "components/About/BridgeSection.tsx",
    "components/Contact/ContactSection.tsx",
  ]) {
    assert.match(source(file), /href=\{(?:footer|intro)\.phoneHref\}/, file);
  }
});

test("email footer and search metadata use the shared phone and valid direct profiles", () => {
  const mail = source("lib/mail.ts");
  const layout = source("app/layout.tsx");
  assert.match(mail, /BUSINESS_PHONE = businessContact\.phone/);
  assert.match(mail, /escapeHtml\(businessContact\.phoneHref\)/);
  assert.match(layout, /telephone: businessContact\.phoneE164/);
  assert.match(layout, /sameAs: socialLinks\s*\.filter\(\(\{ canonicalProfile \}\) => canonicalProfile\)\s*\.map/);
  assert.deepEqual(socialLinks.filter((link) => link.canonicalProfile).map((link) => link.label), ["Instagram", "TikTok", "Threads"]);
});

test("no old reservation number remains in application source", () => {
  const oldPhone = /682[^\d]{0,5}346[^\d]{0,5}4863/;
  function scan(directory) {
    for (const entry of readdirSync(new URL(directory, root), { withFileTypes: true })) {
      const path = directory + entry.name;
      if (entry.isDirectory()) scan(path + "/");
      else if (/\.(?:ts|tsx|js|mjs)$/.test(path)) assert.doesNotMatch(source(path), oldPhone, path);
    }
  }
  for (const directory of ["app/", "components/", "lib/", "sanity/"]) scan(directory);
});

test("WhatsApp opens the approved reservations chat, separate from social profiles", () => {
  assert.equal(businessContact.whatsappHref, "https://wa.me/15096385729");
  const url = new URL(businessContact.whatsappHref);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/" + businessContact.phoneE164.slice(1));
  assert.equal(url.search, "");
  assert.ok(socialLinks.every(({ href }) => !href.includes("wa.me") && !href.includes("whatsapp.com")));
});


test("social links use recognizable brand icons with accessible labels", () => {
  const social = source("components/shared/SocialLinks.tsx");
  for (const name of ["FaInstagram", "FaTiktok", "FaFacebookF", "FaThreads"]) {
    assert.ok(social.includes(name), name);
  }
  assert.match(social, /<Icon size=\{19\} aria-hidden="true"/);
  assert.match(social, /title=\{label\}/);
  assert.match(social, /h-11 min-w-11/);
});

test("floating WhatsApp link is fixed, safe-area aware and accessible", () => {
  const floating = source("components/shared/FloatingWhatsApp.tsx");
  assert.match(floating, /href=\{businessContact\.whatsappHref\}/);
  assert.match(floating, /target="_blank"/);
  assert.match(floating, /rel="noopener noreferrer"/);
  assert.match(floating, /aria-label="Chat with Savannah Retreats Africa on WhatsApp/);
  assert.match(floating, /<FaWhatsapp/);
  assert.match(floating, /className="fixed z-30 flex h-14 w-14/);
  assert.match(floating, /safe-area-inset-right/);
  assert.match(floating, /safe-area-inset-bottom/);
  assert.match(floating, /focus-visible:outline/);
});

test("the public layout mounts one floating WhatsApp link outside page content", () => {
  const publicLayout = source("app/(root)/layout.tsx");
  assert.equal((publicLayout.match(/<FloatingWhatsApp\s*\/>/g) || []).length, 1);
  assert.match(publicLayout, /<Footer\s*\/>\s*<FloatingWhatsApp\s*\/>/);
  assert.doesNotMatch(publicLayout, /<(?:html|body)\b/i);
  assert.doesNotMatch(source("app/layout.tsx"), /<FloatingWhatsApp\s*\/>/);
});

test("footer reserves space for the floating contact control and one Contact link", () => {
  const footer = source("components/Landing-Page/Footer.tsx");
  assert.match(footer, /<footer className="bg-umber pt-20 pb-28"/);
  assert.match(footer, /\.filter\(\(link\) => link\.href !== "\/contact"\)/);
});
