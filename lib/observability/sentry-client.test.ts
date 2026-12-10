import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { init, captureException, loaded } = vi.hoisted(() => ({
  init: vi.fn(),
  captureException: vi.fn(),
  loaded: vi.fn(),
}));
vi.mock("@sentry/nextjs", () => {
  loaded();
  return { init, captureException };
});

beforeEach(() => {
  vi.resetModules();
  init.mockReset();
  captureException.mockReset();
  loaded.mockReset();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("captureError (erro de raiz durante o carregamento)", () => {
  it("espera o init: captureException só roda depois de Sentry.init", async () => {
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://abc@o1.ingest.de.sentry.io/1");
    const { initSentry, captureError } = await import("./sentry-client");
    void initSentry(); // o instrumentation-client começa o init, ainda pendente
    const error = new Error("falha na raiz");
    await captureError(error); // o global-error captura antes do init terminar
    expect(init).toHaveBeenCalledTimes(1);
    expect(captureException).toHaveBeenCalledWith(error);
    expect(init.mock.invocationCallOrder[0]).toBeLessThan(captureException.mock.invocationCallOrder[0]!);
  });

  it("init roda uma só vez mesmo com várias chamadas", async () => {
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://abc@o1.ingest.de.sentry.io/1");
    const { initSentry, captureError } = await import("./sentry-client");
    await Promise.all([initSentry(), captureError(new Error("a")), captureError(new Error("b"))]);
    expect(init).toHaveBeenCalledTimes(1);
    expect(captureException).toHaveBeenCalledTimes(2);
  });

  it("sem DSN da UE não captura nem baixa o SDK", async () => {
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://abc@evil.com/1");
    const { captureError } = await import("./sentry-client");
    await captureError(new Error("x"));
    expect(loaded).not.toHaveBeenCalled();
    expect(init).not.toHaveBeenCalled();
    expect(captureException).not.toHaveBeenCalled();
  });
});
