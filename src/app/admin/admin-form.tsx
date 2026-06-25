"use client";

import { FormEvent, useEffect, useState } from "react";

export default function AdminForm() {
  const [ctaUrl, setCtaUrl] = useState("");
  const [message, setMessage] = useState("বর্তমান URL লোড হচ্ছে...");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadCtaUrl() {
      try {
        const response = await fetch("/api/cta");
        const data = (await response.json()) as { ctaUrl?: string };
        setCtaUrl(data.ctaUrl || "");
        setMessage("বর্তমান CTA URL প্রস্তুত।");
      } catch {
        setMessage("URL লোড করা যায়নি।");
      }
    }

    loadCtaUrl();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("সেভ হচ্ছে...");

    try {
      const response = await fetch("/api/cta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ctaUrl }),
      });
      const data = (await response.json()) as {
        ctaUrl?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "CTA URL সেভ করা যায়নি।");
      }

      setCtaUrl(data.ctaUrl || ctaUrl);
      setMessage("CTA URL সেভ হয়েছে।");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "CTA URL সেভ করা যায়নি।",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <label htmlFor="ctaUrl">CTA URL</label>
      <input
        id="ctaUrl"
        name="ctaUrl"
        onChange={(event) => setCtaUrl(event.target.value)}
        placeholder="https://example.com/apply"
        required
        type="url"
        value={ctaUrl}
      />
      <button type="submit" disabled={isSaving}>
        {isSaving ? "সেভ হচ্ছে..." : "সেভ করুন"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
