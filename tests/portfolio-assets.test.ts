import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { portfolioData } from "../src/lib/portfolio-data.ts";

const publicDir = path.resolve(process.cwd(), "public");

describe("portfolio-data and public assets", () => {
  it("does not expose sensitive personal fields on profile", () => {
    const profileRecord = portfolioData.profile as unknown as Record<
      string,
      unknown
    >;
    assert.equal("dateOfBirth" in profileRecord, false);
    assert.equal("zipCode" in profileRecord, false);
    assert.equal("coordinates" in profileRecord, false);
  });

  it("has all referenced public certificate, icon, photo, and resume files", () => {
    assert.equal(fs.existsSync(path.join(publicDir, "resume.pdf")), true);
    assert.equal(fs.existsSync(path.join(publicDir, "photo.png")), true);

    for (const cert of portfolioData.certifications) {
      if (cert.link) {
        const cleanRel = cert.link.split("#")[0].replace(/^\/+/, "");
        assert.equal(
          fs.existsSync(path.join(publicDir, cleanRel)),
          true,
          `Missing certificate asset: ${cleanRel}`
        );
      }
    }

    const allSkills = [
      ...portfolioData.skills.languages,
      ...portfolioData.skills.frontend,
      ...portfolioData.skills.backend,
      ...portfolioData.skills.tools,
    ];
    for (const skill of allSkills) {
      if (skill.customIconSrc) {
        const cleanRel = skill.customIconSrc.replace(/^\/+/, "");
        assert.equal(
          fs.existsSync(path.join(publicDir, cleanRel)),
          true,
          `Missing skill icon asset: ${cleanRel}`
        );
      }
    }
  });
});
