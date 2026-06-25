import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

const CTA_KEY = "landing_cta_url";
const DEFAULT_CTA_URL = "https://forms.gle/example-work-from-home";

let initialized = false;

function getDatabaseUrl() {
  return process.env.DATABASE_URL;
}

function fallbackCtaUrl() {
  return process.env.DEFAULT_CTA_URL || DEFAULT_CTA_URL;
}

async function ensureSettingsTable(sql: NeonQueryFunction<false, false>) {
  if (initialized) {
    return;
  }

  await sql`
    CREATE TABLE IF NOT EXISTS app_settings (
      key text PRIMARY KEY,
      value text NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  initialized = true;
}

export async function getCtaUrl() {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    return fallbackCtaUrl();
  }

  const sql = neon(databaseUrl);
  await ensureSettingsTable(sql);

  const rows = await sql`
    SELECT value
    FROM app_settings
    WHERE key = ${CTA_KEY}
    LIMIT 1
  `;

  return (rows[0]?.value as string | undefined) || fallbackCtaUrl();
}

export async function setCtaUrl(url: string) {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const parsedUrl = new URL(url);
  const normalizedUrl = parsedUrl.toString();
  const sql = neon(databaseUrl);

  await ensureSettingsTable(sql);
  await sql`
    INSERT INTO app_settings (key, value, updated_at)
    VALUES (${CTA_KEY}, ${normalizedUrl}, now())
    ON CONFLICT (key)
    DO UPDATE SET value = excluded.value, updated_at = now()
  `;

  return normalizedUrl;
}
