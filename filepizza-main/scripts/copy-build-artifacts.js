const fs = require('node:fs')
const path = require('node:path')

const copy = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true })
  fs.cpSync(from, to, { recursive: true, force: true })
}

copy(
  path.resolve(__dirname, '..', 'public'),
  path.resolve(__dirname, '..', '.next', 'standalone', 'public'),
)

copy(
  path.resolve(__dirname, '..', '.next', 'static'),
  path.resolve(__dirname, '..', '.next', 'standalone', '.next', 'static'),
)
