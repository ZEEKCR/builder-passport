import type { Auth } from "./config";

export type AuthRequestError = {
  status: number;
  code?: string;
  message?: string;
};

export type AuthRequestResult =
  | { ok: true; data: Record<string, unknown> | null }
  | { ok: false; error: AuthRequestError };

type HeaderSource = Pick<Headers, "get">;

/**
 * Llama a un endpoint de Better Auth por su handler HTTP, no por `auth.api.*`.
 * Así pasan por el rate limit por IP y por los mismos hooks (cookies de sesión)
 * que usa la ruta `/api/auth/[...all]`, igual que si viniera del navegador.
 */
export async function postAuthEndpoint(
  authInstance: Auth,
  baseURL: string,
  path: string,
  body: Record<string, unknown>,
  incomingHeaders: HeaderSource,
  onResponseHeaders?: (headers: Headers) => void | Promise<void>,
): Promise<AuthRequestResult> {
  const headers = new Headers();
  headers.set("content-type", "application/json");
  headers.set("origin", baseURL);
  for (const name of ["x-forwarded-for", "x-real-ip", "user-agent", "cookie"]) {
    const value = incomingHeaders.get(name);
    if (value) headers.set(name, value);
  }

  const response = await authInstance.handler(
    new Request(new URL(`/api/auth${path}`, baseURL), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    }),
  );

  if (onResponseHeaders) await onResponseHeaders(response.headers);

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const errorBody =
      parsed && typeof parsed === "object"
        ? (parsed as { code?: unknown; message?: unknown })
        : null;
    return {
      ok: false,
      error: {
        status: response.status,
        code: typeof errorBody?.code === "string" ? errorBody.code : undefined,
        message:
          typeof errorBody?.message === "string"
            ? errorBody.message
            : undefined,
      },
    };
  }

  return {
    ok: true,
    data:
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, unknown>)
        : null,
  };
}

export function isAuthRequestError(value: unknown): value is AuthRequestError {
  return (
    typeof value === "object" &&
    value !== null &&
    "status" in value &&
    typeof (value as { status?: unknown }).status === "number"
  );
}

export type ParsedSetCookie = {
  name: string;
  value: string;
  options: {
    path?: string;
    domain?: string;
    maxAge?: number;
    expires?: Date;
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: "lax" | "strict" | "none";
  };
};

/** Convierte una cabecera Set-Cookie en nombre, valor y opciones para `cookies().set`. */
export function parseSetCookie(header: string): ParsedSetCookie | null {
  const [pair, ...attributes] = header.split(";");
  const separator = pair?.indexOf("=") ?? -1;
  if (!pair || separator <= 0) return null;

  const name = pair.slice(0, separator).trim();
  const value = pair.slice(separator + 1).trim();
  if (!name) return null;

  const options: ParsedSetCookie["options"] = {};
  for (const attribute of attributes) {
    const [rawKey, ...rest] = attribute.split("=");
    const key = rawKey?.trim().toLowerCase();
    const attrValue = rest.join("=").trim();
    if (key === "path") options.path = attrValue;
    else if (key === "domain") options.domain = attrValue;
    else if (key === "max-age") {
      const maxAge = Number(attrValue);
      if (Number.isFinite(maxAge)) options.maxAge = maxAge;
    } else if (key === "expires") {
      const expires = new Date(attrValue);
      if (!Number.isNaN(expires.getTime())) options.expires = expires;
    } else if (key === "httponly") options.httpOnly = true;
    else if (key === "secure") options.secure = true;
    else if (key === "samesite") {
      const sameSite = attrValue.toLowerCase();
      if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
        options.sameSite = sameSite;
      }
    }
  }

  return { name, value, options };
}

export function getSetCookieHeaders(headers: Headers): string[] {
  const withGetSetCookie = headers as Headers & {
    getSetCookie?: () => string[];
  };
  if (typeof withGetSetCookie.getSetCookie === "function") {
    return withGetSetCookie.getSetCookie();
  }
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}
