'use strict';

const { Events } = require('../../../util/Constants');

/**
 * Fired when the client's sessions list changes (login from another device, session expired, etc.).
 * Payload: array of Session objects.
 */
module.exports = (client, { d: data }) => {
  // Update session cache
  if (client.sessions) {
    client.sessions.cache.clear();
    for (const session of data) {
      client.sessions._add(session, true, { id: session.id_hash });
    }
  }

  /**
   * Emitted when the client's active sessions are replaced (another device logged in, session expired, etc.).
   * @event Client#sessionsReplace
   * @param {Object[]} sessions Array of raw session objects
   */
  client.emit(Events.SESSIONS_REPLACE, data);
};
