import log from '../src/index';

log.success('Operation successful!');
log.debug('Debug information', { data: 123 });

// Configuration with TypeScript types
log.config({
  timestamps: true,
  level: 'info'
});

// Scoped logging
const dbLog = log.scope('Database');
dbLog.info('Connected to database');
