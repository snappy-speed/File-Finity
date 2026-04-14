#!/usr/bin/env node
const express = require('express')
const { ExpressPeerServer } = require('peer')

const app = express();
const port = Number(process.env.PEERJS_PORT || 9000);
const server = app.listen(port);
const peerServer = ExpressPeerServer(server, {
  path: '/filepizza'
})

app.use('/peerjs', peerServer)

console.log(`[peerjs] Listening on http://localhost:${port}/peerjs`)

server.on('error', (error) => {
  console.error(`[peerjs] Failed to bind port ${port}:`, error.message)
  process.exit(1)
})

peerServer.on('error', (error) => {
  console.error('[peerjs] Server error:', error.message)
  process.exit(1)
})
