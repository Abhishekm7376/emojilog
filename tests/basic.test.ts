import log from '../src/index';

const mockConsole = {
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn()
};

beforeAll(() => {
  global.console = mockConsole as any;
});

beforeEach(() => {
  jest.clearAllMocks();
  log.config({ level: 'debug', timestamps: false });
});

test('success method works', () => {
  log.success('Test message');
  expect(console.log).toHaveBeenCalledWith(expect.stringContaining('✅'), expect.stringContaining('Test message'));
});

test('error method works', () => {
  log.error('Test error');
  expect(console.error).toHaveBeenCalledWith(expect.stringContaining('❌'), expect.stringContaining('Test error'));
});

test('config changes behavior', () => {
  log.config({ level: 'error' });
  log.debug('Should not appear');
  expect(console.log).not.toHaveBeenCalled();
});

test('scope creates scoped logger', () => {
  const scopedLog = log.scope('API');
  scopedLog.success('Request completed');
  expect(console.log).toHaveBeenCalledWith(expect.stringContaining('✅'), expect.stringContaining('[API]'), expect.stringContaining('Request completed'));
});
