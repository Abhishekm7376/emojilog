import chalk from 'chalk';
import { EmojilogConfig, Emojilog } from './types';

const defaultConfig: EmojilogConfig = {
  timestamps: false,
  level: 'debug'
};

let currentConfig: EmojilogConfig = { ...defaultConfig };

const isBrowser =
  typeof window !== 'undefined' && typeof window.document !== 'undefined';
const isProduction = isBrowser
  ? window.location.hostname !== 'localhost' &&
    !window.location.hostname.startsWith('127.')
  : process.env.NODE_ENV === 'production';

// 🔧 Helper to safely apply chalk colors
function colorize(color: keyof typeof chalk, text: string) {
  return (chalk as any)[color](text);
}

function shouldLog(level: string): boolean {
  const levels = ['debug', 'info', 'warn', 'error', 'silent'];
  const currentLevelIndex = levels.indexOf(currentConfig.level || 'debug');
  const messageLevelIndex = levels.indexOf(level);
  return messageLevelIndex >= currentLevelIndex;
}

function formatMessage(
  emoji: string,
  color: keyof typeof chalk,
  args: any[]
): any[] {
  const messageParts: any[] = [];

  if (currentConfig.timestamps) {
    const timestamp = chalk.gray(`[${new Date().toLocaleTimeString()}]`);
    messageParts.push(timestamp);
  }

  messageParts.push(colorize(color, emoji)); // ✅ fixed
  const coloredArgs = args.map((a) =>
    typeof a === 'string' ? colorize(color, a) : a // ✅ fixed
  );

  return [...messageParts, ...coloredArgs];
}

function createLogFunction(
  emoji: string,
  level: string,
  color: keyof typeof chalk,
  consoleMethod: 'log' | 'warn' | 'error' = 'log'
) {
  return (...args: any[]) => {
    if (!shouldLog(level)) return;

    if (level === 'debug' && isProduction && currentConfig.level !== 'debug')
      return;

    const formattedArgs = formatMessage(emoji, color, args);
    console[consoleMethod](...formattedArgs);
  };
}

function createScopedLog(scope: string): Emojilog {
  return {
    success: (...args: any[]) => log.success(`[${scope}]`, ...args),
    warn: (...args: any[]) => log.warn(`[${scope}]`, ...args),
    error: (...args: any[]) => log.error(`[${scope}]`, ...args),
    debug: (...args: any[]) => log.debug(`[${scope}]`, ...args),
    info: (...args: any[]) => log.info(`[${scope}]`, ...args),
    config: log.config,
    scope: (name: string) => createScopedLog(`${scope}:${name}`)
  };
}

const log: Emojilog = {
  success: createLogFunction('✅', 'info', 'green'),
  warn: createLogFunction('⚠️', 'warn', 'yellow', 'warn'),
  error: createLogFunction('❌', 'error', 'red', 'error'),
  debug: createLogFunction('🔍', 'debug', 'blue'),
  info: createLogFunction('ℹ️', 'info', 'cyan'),

  config: (newConfig: EmojilogConfig) => {
    currentConfig = { ...currentConfig, ...newConfig };
  },

  scope: (name: string) => createScopedLog(name)
};

if (isProduction) {
  currentConfig.level = 'warn';
}

export default log;
