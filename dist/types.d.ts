export interface EmojilogConfig {
    timestamps?: boolean;
    level?: 'debug' | 'info' | 'warn' | 'error' | 'silent';
}
export interface Emojilog {
    success: (...args: any[]) => void;
    warn: (...args: any[]) => void;
    error: (...args: any[]) => void;
    debug: (...args: any[]) => void;
    info: (...args: any[]) => void;
    config: (newConfig: EmojilogConfig) => void;
    scope: (name: string) => Emojilog;
}
