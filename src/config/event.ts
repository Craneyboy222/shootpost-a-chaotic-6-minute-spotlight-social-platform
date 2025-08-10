/* Event configuration */
export const EVENT_CONFIG = {
  realTimeUpdates: true,
  maxListeners: 100,
  logLevel: 'info',
  errorLogPath: '/var/log/myapp/error.log',
  eventTypes: ['userConnected', 'postCreated', 'commentAdded', 'profileUpdated']
};