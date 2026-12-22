// Una sola petición de diagnóstico, sin historial, herramientas ni datos del proyecto.
function probe(run = require('node:child_process').spawnSync) {
  const proc = run(process.platform === 'win32' ? 'claude.exe' : 'claude', [
    '-p', '--safe-mode', '--strict-mcp-config', '--no-session-persistence',
    '--tools', '', '--output-format', 'json', '--model', 'opus', 'Responde solo LISTO'
  ], { encoding: 'utf8', timeout: 30000, input: '', windowsHide: true })
  if (proc.error) throw new Error(proc.error.code || 'Fallo al iniciar Claude')
  if (proc.status !== 0) throw new Error('Claude finalizó con código ' + proc.status)
  const reply = JSON.parse(proc.stdout)
  if (reply.is_error || reply.result?.trim() !== 'LISTO') throw new Error('respuesta inesperada')
  const models = Object.keys(reply.modelUsage || {})
  if (models.length !== 1 || !/^claude-opus-/.test(models[0])) throw new Error('Opus sin confirmar')
  return models[0]
}

module.exports = probe
if (require.main === module) {
  try {
    console.log('CLI directa verificada', probe())
  } catch (error) {
    console.error(error instanceof SyntaxError ? 'Salida JSON inválida' : error.message)
    process.exitCode = 1
  }
}
