const { PeerServer } = require('peer');

const peerServer = PeerServer({
  port: process.env.PORT || 10000,
  path: '/peerjs',
  allow_discovery: false,
  proxied: true
});

console.log('Resonance PeerJS server running');
