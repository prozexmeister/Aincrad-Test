// Recibe metadatos de Nimbalyst. No envía mensajes ni modifica sesiones.
const models = new Map([
  ['claude-code-cli', 'claude-code-cli:opus'],
  ['openai-codex', 'openai-codex:gpt-6.3-astra']
])

function check(target, peers) {
  const model = models.get(target.provider)
  if (!model || target.model !== model) return 'modelo'
  if (target.status !== 'idle' || target.pendingPrompt || target.prompts?.length !== 0 ||
      target.errorMessage) return 'ocupada'
  const group = peers.filter(p => p.provider === target.provider)
  if (group.some(p => !Array.isArray(p.prompts) ||
      p.prompts.some(q => q.status === 'pending' && !q.claimedAt))) return 'sin recoger'
  if (peers.filter(p => p.status !== 'idle' || p.prompts?.length).length >= 3) return 'limite'
  if (group.some(p => p.model !== model)) return 'modelo'
  const sessions = [target, ...group]
  if (sessions.some(p => p.errorMessage || p.pendingPrompt)) return 'sin validar'
  if (group.some(p => p.status !== 'idle' &&
      !p.prompts.some(q => q.status === 'executing' && q.claimedAt))) return 'sin validar'
  if (sessions.some(p => p.accepted === true && p.lastResponse && p.status === 'idle')) {
    return 'disponible'
  }
  if (sessions.some(p => p.status !== 'idle' || p.lastResponse || p.prompts.length)) {
    return 'sin validar'
  }
  return 'piloto'
}

module.exports = check
if (require.main === module) {
  const { target, peers } = JSON.parse(require('node:fs').readFileSync(0, 'utf8'))
  const result = check(target, peers)
  console.log(result)
  if (!['piloto', 'disponible'].includes(result)) process.exitCode = 1
}
