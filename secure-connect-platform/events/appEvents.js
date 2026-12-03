const EventEmitter = require('events');

const appEvents = new EventEmitter();

appEvents.on('userRegistered', ({ username, email }) => {
  console.log(`[EVENT] userRegistered: ${username} (${email})`);
});

appEvents.on('userLoggedIn', ({ username }) => {
  console.log(`[EVENT] userLoggedIn: ${username}`);
});

appEvents.on('noteCreated', ({ noteId, owner }) => {
  console.log(`[EVENT] noteCreated: ${noteId} by user ${owner}`);
});

appEvents.on('noteUpdated', ({ noteId, owner }) => {
  console.log(`[EVENT] noteUpdated: ${noteId} by user ${owner}`);
});

appEvents.on('noteDeleted', ({ noteId, owner }) => {
  console.log(`[EVENT] noteDeleted: ${noteId} by user ${owner}`);
});

appEvents.on('chatMessage', ({ room, username }) => {
  console.log(`[EVENT] chatMessage in [${room}] from ${username}`);
});

module.exports = appEvents;
