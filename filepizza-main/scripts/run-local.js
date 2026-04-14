const { spawn } = require('node:child_process')
const path = require('node:path')

const mode = process.argv[2] === 'start' ? 'start' : 'dev'
const nextBin = require.resolve('next/dist/bin/next')

const env = {
  ...process.env,
  PEERJS_HOST: process.env.PEERJS_HOST || 'localhost',
  PEERJS_PORT: process.env.PEERJS_PORT || '9000',
  PEERJS_PATH: process.env.PEERJS_PATH || '/peerjs/filepizza',
}

const peerServerPath = path.resolve(__dirname, '..', 'bin', 'peerjs.js')
const children = []

const spawnChild = (name, command, args) => {
  const child = spawn(command, args, {
    env,
    stdio: 'inherit',
  })

  child.on('error', (error) => {
    console.error(`[${name}] failed:`, error.message)
    shutdown(1)
  })

  child.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown(code)
    }
  })

  children.push(child)
  return child
}

const shutdown = (exitCode = 0) => {
  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGINT')
    }
  }
  process.exit(exitCode)
}

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))

console.log(
  `[local] Starting PeerJS signaling server on http://localhost:${env.PEERJS_PORT}/peerjs`,
)
spawnChild('peerjs', process.execPath, [peerServerPath])

const appPort = env.PORT || '3000'
console.log(`[local] Starting Next.js (${mode}) on http://localhost:${appPort}`)
spawnChild('next', process.execPath, [nextBin, mode])
