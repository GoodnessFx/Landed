import { spawn } from 'node:child_process'

const [command, ...args] = process.argv.slice(2)

if (!command) {
  console.error('A command is required.')
  process.exit(1)
}

if (command === 'next' && ['dev', 'start'].includes(args[0])) {
  const hasPort = args.some((arg) => arg === '--port' || arg === '-p' || arg.startsWith('--port='))

  if (!hasPort) {
    args.splice(1, 0, '--port', process.env.PORT || '3000')
  }
}

const nodeOptions = [process.env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' ')
const child = spawn(command, args, {
  env: { ...process.env, NODE_OPTIONS: nodeOptions },
  shell: process.platform === 'win32',
  stdio: 'inherit',
})

child.on('error', (error) => {
  console.error(error.message)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }

  process.exit(code ?? 1)
})
