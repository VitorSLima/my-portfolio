import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { init, loaded } = vi.hoisted(() => ({ init: vi.fn(), loaded: vi.fn() }));
vi.mock("@sentry/nextjs", () => {
  loaded();
  return { init, captureException: vi.fn() };
});

const EU_DSN = "https://abc123@o123.ingest.de.sentry.io/456";

beforeEach(() => {
  vi.resetModules();
  init.mockClear();
  loaded.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

/** Carrega o arquivo e espera o init terminar (a promise compartilhada), sem depender de tempo. */
async function load(dsn: string) {
  vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", dsn);
  await import("./instrumentation-client");
  const { initSentry } = await import("@/lib/observability/sentry-client");
  return initSentry();
}

describe("instrumentation-client (init condicional)", () => {
  it("sem DSN, Sentry.init não é chamado e o SDK não é baixado", async () => {
    expect(await load("")).toBeNull();
    expect(init).not.toHaveBeenCalled();
    expect(loaded).not.toHaveBeenCalled();
  });

  it.each([
    "https://abc@o1.ingest.sentry.io/1",
    "https://abc@o1.ingest.us.sentry.io/1",
    "https://abc@evil.com/1",
    "http://abc@o1.ingest.de.sentry.io/1",
    "lixo",
  ])("DSN fora da UE (%s): não inicia e o SDK não é baixado", async (dsn) => {
    expect(await load(dsn)).toBeNull();
    expect(init).not.toHaveBeenCalled();
    expect(loaded).not.toHaveBeenCalled();
  });

  it("DSN da UE: init uma vez, sem tracing, logs ou integrações extras", async () => {
    expect(await load(EU_DSN)).not.toBeNull();
    expect(init).toHaveBeenCalledTimes(1);
    const options = init.mock.calls[0]![0] as Record<string, unknown>;
    expect(options.dsn).toBe(EU_DSN);
    expect(options.dataCollection).toBeDefined();
    for (const key of ["tracesSampleRate", "tracesSampler", "enableLogs", "integrations", "profilesSampleRate"]) {
      expect(options).not.toHaveProperty(key);
    }
  });
});
