import { spawn } from 'node:child_process'

let [command, ...args] = process.argv.slice(2)

if (!command) {
  console.error('A command is required.')
  process.exit(1)
}

// Figma Make injects the Payload bootstrap environment and uses the full
// `payload build`. Generic hosts (for example Vercel) do not receive those
// platform-owned values, but the Next.js build can still compile the app.
if (command === 'payload' && args[0] === 'build' && !process.env.FIGMA_EID) {
  command = 'next'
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
