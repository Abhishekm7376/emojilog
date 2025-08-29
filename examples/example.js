// JavaScript usage
const log = require('../dist/index.js').default;

log.success('Operation successful!');
log.warn('This is a warning');
log.error('Something went wrong');

// Configuration
log.config({ timestamps: true });

// Scoped logging
const apiLog = log.scope('API');
apiLog.info('Making request to /users');
