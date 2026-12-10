import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const init = vi.hoisted(() => vi.fn());
vi.mock("@sentry/nextjs", () => ({ init }));

const EU_DSN = "https://abc123@o123.ingest.de.sentry.io/456";

beforeEach(() => {
  vi.resetModules();
  init.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

async function load(dsn: string) {
  vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", dsn);
  await import("./instrumentation-client");
}

describe("instrumentation-client (init condicional)", () => {
  it("sem DSN, Sentry.init não é chamado", async () => {
    await load("");
    await new Promise((r) => setTimeout(r, 20));
    expect(init).not.toHaveBeenCalled();
  });

  it("DSN fora da região UE é ignorado", async () => {
    await load("https://abc@o1.ingest.sentry.io/1");
    await new Promise((r) => setTimeout(r, 20));
    expect(init).not.toHaveBeenCalled();
  });

  it("DSN da UE: init uma vez, sem tracing, logs ou integrações extras", async () => {
    await load(EU_DSN);
    await vi.waitFor(() => expect(init).toHaveBeenCalledTimes(1));
    const options = init.mock.calls[0]![0] as Record<string, unknown>;
    expect(options.dsn).toBe(EU_DSN);
    expect(options.dataCollection).toBeDefined();
    for (const key of ["tracesSampleRate", "tracesSampler", "enableLogs", "integrations", "profilesSampleRate"]) {
      expect(options).not.toHaveProperty(key);
    }
  });
});
