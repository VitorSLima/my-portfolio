import { initSentry } from "@/lib/observability/sentry-client";

// Só erros no navegador. Sem DSN da região UE o Sentry não inicia, nada sai para a rede e
// nem o SDK nem a config de privacidade são baixados (imports dinâmicos: fora do First Load JS).
// O init é uma promise compartilhada com o global-error, que espera por ela antes de capturar.
// Sem tracing, logs, Replay, Feedback ou Profiling: não adicionar essas integrações.
void initSentry();
