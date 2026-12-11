import type { Event, EventHint } from "@sentry/nextjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { scrubEvent } from "./sentry-shared";

const scrub = (event: object, hint?: EventHint) => scrubEvent(event as Event, hint);

beforeEach(() => {
  const capture = () => {};
  vi.spyOn(console, "log").mockImplementation(capture);
  vi.spyOn(console, "warn").mockImplementation(capture);
  vi.spyOn(console, "error").mockImplementation(capture);
});

afterEach(async () => {
  vi.restoreAllMocks();
});

describe("evento completo do Sentry", () => {
  it("nenhum dado sensível sai num evento com todas as fontes de vazamento", () => {
    const pgErr = Object.assign(new Error("Key (cpf)=(123.456.789-09) já existe"), {
      code: "23505",
      name: "error",
    });
    const event = {
      user: { id: "42", email: "joao@exemplo.com", username: "joao", ip_address: "10.0.0.1" },
      request: {
        url: "https://app.exemplo.com/pacientes/99?cpf=123.456.789-09#x",
        method: "POST",
        cookies: { session: "abc" },
        data: { email: "joao@exemplo.com" },
        query_string: "cpf=123.456.789-09",
        headers: { authorization: "Bearer xyz", "x-forwarded-for": "10.0.0.1", "user-agent": "ua" },
      },
      extra: { paciente: { nome: "Maria Silva", telefone: "11 99999-0000" }, lista: [{ email: "x@y.com" }] },
      tags: { requestId: "req-1" },
      message: "falha para joao@exemplo.com",
      breadcrumbs: [
        { category: "ui.input", message: "digitou cpf 123.456.789-09" },
        { category: "console", message: "log bruto" },
        { category: "fetch", data: { url: "https://api.stripe.com/v1/x?key=sk_live_ABC" } },
      ],
      exception: { values: [{ type: "error", value: "Key (cpf)=(123.456.789-09) já existe" }] },
    };
    const out = scrub(event, { originalException: pgErr }) as Record<string, unknown> | null;
    expect(out).not.toBeNull();
    const json = JSON.stringify(out);
    for (const secret of [
      "joao@exemplo.com",
      "123.456.789-09",
      "Maria Silva",
      "99999-0000",
      "x@y.com",
      "Bearer xyz",
      "10.0.0.1",
      "sk_live_ABC",
      "session",
      "abc",
    ]) {
      expect(json).not.toContain(secret);
    }
    expect((out as { user: unknown }).user).toEqual({ id: "42" });
  });

  it("objeto circular dentro do evento não lança e volta com [circular]", () => {
    const event: Record<string, unknown> = { extra: { nome: "Maria" } };
    (event.extra as Record<string, unknown>).self = event.extra;
    expect(() => scrub(event)).not.toThrow();
    expect(JSON.stringify(scrub(event))).not.toContain("Maria");
  });
});

describe("DSN do Sentry", () => {
  it("aceita só host *.ingest.de.sentry.io em https", async () => {
    const { isEuDsn } = await import("./sentry-shared");
    expect(isEuDsn("https://abc@o1.ingest.de.sentry.io/1")).toBe(true);
    const recusados = [
      "https://o1.ingest.de.sentry.io.evil.com/1",
      "https://evil.com/.ingest.de.sentry.io/1",
      "https://evil.com#.ingest.de.sentry.io/1",
      "https://evilingest.de.sentry.io/1",
      "https://ingest.de.sentry.io/1",
      "http://o1.ingest.de.sentry.io/1",
      "https://o1.ingest.sentry.io/1",
      "https://o1.ingest.us.sentry.io/1",
      "não é uma URL",
      "",
    ];
    for (const dsn of recusados) expect(isEuDsn(dsn), dsn).toBe(false);
  });
});

describe("achados do Sourcery (PR #2)", () => {
  it("user.id passa por scrubString", () => {
    const out = scrub({ user: { id: "joao@exemplo.com", email: "x@y.com" } }) as { user: { id: string } };
    expect(JSON.stringify(out)).not.toContain("joao@exemplo.com");
    expect(JSON.stringify(out)).not.toContain("x@y.com");
    expect((scrub({ user: { id: "42" } }) as { user: unknown }).user).toEqual({ id: "42" });
  });

  it("stacktrace: vars, contexto de código e campos extras saem; filename sem query e sem PII", () => {
    const event = {
      exception: {
        values: [
          {
            type: "Error",
            value: "falha",
            stacktrace: {
              frames: [
                {
                  filename: "https://site.com/_next/static/chunks/a.js?email=joao@exemplo.com",
                  abs_path: "https://site.com/_next/static/chunks/joao@exemplo.com.js",
                  function: "tratar",
                  lineno: 10,
                  colno: 5,
                  in_app: true,
                  context_line: "const email = 'joao@exemplo.com'",
                  pre_context: ["cpf = 123.456.789-09"],
                  post_context: ["token = Bearer abc.def"],
                  vars: { cpf: "123.456.789-09", nome: "Maria Silva" },
                },
                "lixo",
              ],
            },
          },
        ],
      },
    };
    const out = scrub(event) as {
      exception: { values: { stacktrace: { frames: Record<string, unknown>[] } }[] };
    };
    const json = JSON.stringify(out);
    for (const secret of ["joao@exemplo.com", "123.456.789-09", "Maria Silva", "Bearer abc", "context_line", "vars"]) {
      expect(json).not.toContain(secret);
    }
    const [frame] = out.exception.values[0]!.stacktrace.frames;
    expect(frame).toMatchObject({ function: "tratar", lineno: 10, colno: 5, in_app: true });
    expect(out.exception.values[0]!.stacktrace.frames).toHaveLength(1);
  });

  it("frame de script inline: e-mail no caminho da página é removido", () => {
    const out = scrub({
      exception: {
        values: [
          {
            type: "Error",
            value: "x",
            stacktrace: {
              frames: [
                { filename: "https://site/convite/joao@exemplo.com" },
                { filename: "https://site/p/joao%40exemplo.com" },
              ],
            },
          },
        ],
      },
    });
    expect(JSON.stringify(out)).not.toMatch(/joao|exemplo/);
  });

  it("frame: hash numérico de 13+ dígitos no nome do chunk fica intacto", () => {
    const out = scrub({
      exception: {
        values: [
          {
            type: "Error",
            value: "x",
            stacktrace: { frames: [{ filename: "https://site/_next/static/chunks/a-1234567890123.js?v=1" }] },
          },
        ],
      },
    }) as { exception: { values: { stacktrace: { frames: Record<string, string>[] } }[] } };
    expect(out.exception.values[0]!.stacktrace.frames[0]).toEqual({
      filename: "https://site/_next/static/chunks/a-1234567890123.js",
    });
  });

  it.each([
    ["%2540 (duplo)", "https://site/u/joao%2540exemplo.com"],
    ["%252540 (triplo)", "https://site/u/joao%252540exemplo.com"],
    ["ponto codificado no domínio (%2E)", "https://site/u/joao@x%2Ecom"],
    ["@ de largura total (U+FF20)", "https://site/u/joao\uFF20x.com"],
    ["largura zero antes do @", "https://site/u/ma\u200bria@exemplo.com"],
    ["CPF no caminho", "https://site/c/123.456.789-09"],
    ["CPF no host", "https://123.456.789-09.site.com/a.js"],
  ])("frame: %s vira :redacted", (_nome, filename) => {
    const out = scrub({
      exception: { values: [{ type: "Error", value: "x", stacktrace: { frames: [{ filename }] } }] },
    }) as { exception: { values: { stacktrace: { frames: { filename: string }[] } }[] } };
    const got = out.exception.values[0]!.stacktrace.frames[0]!.filename;
    expect(got).toContain(":redacted");
    expect(got).not.toMatch(/joao|ria@|exemplo|123\.456|789-09/);
  });

  it("frame mantém o caminho (inclusive segmentos com @) e tira query e fragmento", () => {
    const out = scrub({
      exception: {
        values: [
          {
            type: "Error",
            value: "x",
            stacktrace: {
              frames: [
                {
                  filename: "https://site/_next/static/chunks/node_modules_@sentry_core_abc.js?v=1",
                  abs_path: "https://site/_next/static/chunks/node_modules_@better-auth_x.js#L10",
                },
              ],
            },
          },
        ],
      },
    }) as { exception: { values: { stacktrace: { frames: Record<string, string>[] } }[] } };
    expect(out.exception.values[0]!.stacktrace.frames[0]).toEqual({
      filename: "https://site/_next/static/chunks/node_modules_@sentry_core_abc.js",
      abs_path: "https://site/_next/static/chunks/node_modules_@better-auth_x.js",
    });
  });

  it("contexto seguro profundo não devolve o objeto original", () => {
    let deep: Record<string, unknown> = { email: "joao@exemplo.com", cpf: "123.456.789-09" };
    for (let i = 0; i < 12; i++) deep = { n: deep };
    const out = scrub({ contexts: { os: { name: "iOS", deep } } });
    expect(JSON.stringify(out)).not.toContain("joao@exemplo.com");
    expect(JSON.stringify(out)).not.toContain("123.456.789-09");
  });

  it("host com CPF no subdomínio e path codificado várias vezes são limpos", () => {
    const e1 = scrub({ request: { url: "https://123.456.789-09.exemplo.com/a" } }) as { request: { url: string } };
    expect(e1.request.url).not.toContain("123.456.789-09");
    let seg = "joao@exemplo.com";
    for (let i = 0; i < 6; i++) seg = encodeURIComponent(seg);
    const e2 = scrub({ request: { url: `https://site.com/${seg}` } }) as { request: { url: string } };
    expect(e2.request.url).toBe("https://site.com/:redacted");
  });

  it("e-mail com acento e e-mail codificado (%40) na mensagem saem inteiros", () => {
    const out = scrub({ message: "falha para joão@exemplo.com e maria%40exemplo.com e jose%2Bx%40exemplo.com" }) as {
      message: string;
    };
    expect(out.message).not.toMatch(/jo|maria|jose|exemplo/);
  });
});

describe("e-mail com marcas combinantes (Segurança, PR #6)", () => {
  it.each(["jon̈as@exemplo.com", "joao@ex͓ample.com"])("%s sai inteiro da mensagem", (email) => {
    const out = scrub({ message: `falha para ${email} no envio` }) as { message: string };
    expect(out.message).toBe("falha para [redacted] no envio");
  });
});
