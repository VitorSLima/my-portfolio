/**
 * Validação do DSN, sem imports: fica no bundle inicial e decide se o SDK do Sentry
 * (e a config de privacidade) devem ser baixados. Só a região UE é aceita.
 */
const EU_HOST = /\.ingest\.de\.sentry\.io$/;

/** Só DSN da região UE (`*.ingest.de.sentry.io`) é aceito; qualquer outro vira "sem Sentry". */
export function isEuDsn(dsn: string): boolean {
  try {
    const url = new URL(dsn);
    return url.protocol === "https:" && EU_HOST.test(url.hostname);
  } catch {
    return false;
  }
}
