import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

const valid = {
  name: "Ayesha Khan",
  email: "ayesha@example.org",
  phone: "",
  organization: "",
  enquiryType: "Training",
  message: "I would like to discuss a communication workshop for our team.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects invalid email and short messages", () => {
    const result = contactSchema.safeParse({ ...valid, email: "invalid", message: "Too short" });
    expect(result.success).toBe(false);
  });

  it("rejects honeypot content", () => {
    expect(contactSchema.safeParse({ ...valid, website: "bot.example" }).success).toBe(false);
  });
});
