import { isEuDsn } from "./dsn";

type SentryModule = typeof import("@sentry/nextjs");

let ready: Promise<SentryModule | null> | undefined;

/**
 * Inicia o Sentry uma única vez (promise compartilhada) e devolve o SDK, ou null quando não há
 * DSN da região UE. DSN ausente ou fora da UE não baixa nada: o host é validado antes dos
 * imports dinâmicos (fora do First Load JS). Nunca rejeita.
 */
export function initSentry(): Promise<SentryModule | null> {
  ready ??= (async () => {
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (!dsn || !isEuDsn(dsn)) return null;
    const [Sentry, { getSentryOptions }] = await Promise.all([
      import("@sentry/nextjs"),
      import("./sentry-shared"),
    ]);
    const options = getSentryOptions(dsn);
    if (!options) return null;
    Sentry.init(options);
    return Sentry;
  })().catch(() => null);
  return ready;
}

/** Captura um erro depois do init (um erro de raiz não se perde se o SDK ainda está carregando). */
export async function captureError(error: unknown): Promise<void> {
  const Sentry = await initSentry();
  Sentry?.captureException(error);
}
