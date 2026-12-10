// Só erros no navegador. Sem DSN o Sentry não inicia, nada sai para a rede e nem o SDK nem a
// config de privacidade são baixados (imports dinâmicos: ficam fora do First Load JS).
// Com DSN fora da região UE, getSentryOptions devolve null e também não inicia.
// Sem tracing, logs, Replay, Feedback ou Profiling: não adicionar essas integrações.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  void Promise.all([import("@sentry/nextjs"), import("@/lib/observability/sentry-shared")]).then(
    ([Sentry, { getSentryOptions }]) => {
      const options = getSentryOptions(dsn);
      if (options) Sentry.init(options);
    },
  );
}

export {};
