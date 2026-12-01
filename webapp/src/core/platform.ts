import { sanitizeUrl } from './sanitize';

export interface PlatformBridge {
  readonly isNative: boolean;
  openExternal(url: string): Promise<void>;
  copyText(text: string): Promise<boolean>;
  share(data: { title: string; text: string; url?: string }): Promise<boolean>;
  haptic(type: 'light' | 'medium' | 'success' | 'warning'): void;
  onBackButton(cb: () => boolean): () => void;
}

interface CapacitorWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
  };
}

export function detectNativePlatform(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as CapacitorWindow).Capacitor;
  if (cap && typeof cap.isNativePlatform === 'function') {
    try {
      return Boolean(cap.isNativePlatform());
    } catch {
      return false;
    }
  }
  return window.location?.protocol === 'capacitor:';
}

export function createWebPlatformBridge(): PlatformBridge {
  const isNative = detectNativePlatform();

  return {
    get isNative() {
      return isNative || detectNativePlatform();
    },

    async openExternal(rawUrl: string): Promise<void> {
      const safe = sanitizeUrl(rawUrl);
      if (!safe || typeof window === 'undefined') return;
      window.open(safe, '_blank', 'noopener,noreferrer');
    },

    async copyText(text: string): Promise<boolean> {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          // Fallback below
        }
      }
      if (typeof document === 'undefined') return false;
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    },

    async share(data): Promise<boolean> {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          await navigator.share(data);
          return true;
        } catch {
          return false;
        }
      }
      return this.copyText(`${data.title}\n${data.text}${data.url ? `\n${data.url}` : ''}`);
    },

    haptic(type): void {
      if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
      const pattern =
        type === 'light' ? 8 : type === 'medium' ? 16 : type === 'success' ? [10, 40, 12] : [20, 40, 20];
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore on unsupported devices
      }
    },

    onBackButton(cb): () => void {
      if (typeof window === 'undefined') return () => {};
      const handler = () => {
        cb();
      };
      window.addEventListener('popstate', handler);
      return () => window.removeEventListener('popstate', handler);
    },
  };
}

export const platform = createWebPlatformBridge();
