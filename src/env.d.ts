interface ImportMetaEnv {
  readonly PUBLIC_EMAIL?: string;
  readonly PUBLIC_CF_BEACON_TOKEN?: string;
  readonly PUBLIC_UMAMI_WEBSITE_ID?: string;
}
interface Window {
  umami?: { track: (name: string, data?: Record<string, string | number>) => void };
}
