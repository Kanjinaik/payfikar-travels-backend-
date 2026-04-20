const LOCAL_API_BASE_URL = "http://127.0.0.1:8000/api";

const isLocalHost = (hostname = "") =>
  hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".local");

const normalizeUrl = (value) => String(value || "").trim().replace(/\/+$/, "");

const parseUrl = (value) => {
  try {
    return new URL(value);
  } catch (error) {
    return null;
  }
};

const shouldPreferLocalApi = (envUrl) => {
  if (typeof window === "undefined") {
    return false;
  }

  if (!isLocalHost(window.location.hostname)) {
    return false;
  }

  const parsedEnvUrl = parseUrl(envUrl);
  if (!parsedEnvUrl) {
    return false;
  }

  return !isLocalHost(parsedEnvUrl.hostname);
};

export const getApiBaseUrl = () => {
  const envUrl = normalizeUrl(process.env.REACT_APP_API_URL);
  if (envUrl) {
    if (shouldPreferLocalApi(envUrl)) {
      return LOCAL_API_BASE_URL;
    }

    return envUrl;
  }

  if (typeof window === "undefined") {
    return LOCAL_API_BASE_URL;
  }

  const { hostname, protocol, origin } = window.location;

  if (isLocalHost(hostname)) {
    return LOCAL_API_BASE_URL;
  }

  if (hostname.endsWith("payfikar.in")) {
    return `${protocol}//api.payfikar.in/api`;
  }

  return `${origin}/api`;
};

export const redirectToPath = (path, navigate) => {
  if (typeof navigate === "function") {
    navigate(path);
    return;
  }

  if (typeof window === "undefined") {
    return;
  }

  try {
    const targetUrl = new URL(path, window.location.origin).toString();
    window.location.assign(targetUrl);
  } catch (error) {
    console.error("Redirect failed:", error);
  }
};
