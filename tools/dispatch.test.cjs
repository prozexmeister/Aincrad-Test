const test = require('node:test')
const assert = require('node:assert/strict')
const check = require('./dispatch.cjs')

const ready = { provider: 'claude-code-cli', model: 'claude-code-cli:opus',
  status: 'idle', pendingPrompt: null, prompts: [], lastResponse: null }
const pending = { ...ready, status: 'running', prompts: [{ status: 'pending', claimedAt: null }] }
const confirmed = { ...ready, lastResponse: 'Validaré los contratos.', accepted: true }

test('running sin recogida bloquea el siguiente encargo', () => {
  assert.equal(check(ready, [pending]), 'sin recoger')
})
test('solo un primer encargo hasta validar una respuesta del proveedor', () => {
  assert.equal(check(ready, []), 'piloto')
  assert.equal(check(ready, [{ ...confirmed, accepted: false }]), 'sin validar')
  assert.equal(check(ready, [confirmed]), 'disponible')
})
test('evita duplicados, cambios de modelo y exceso de concurrencia', () => {
  assert.equal(check(pending, []), 'ocupada')
  assert.equal(check({ ...ready, model: 'claude-code-cli:sonnet-4-6' }, []), 'modelo')
  assert.equal(check(ready, [confirmed, ...Array(3).fill({ ...ready, status: 'running' })]), 'limite')
})

test('una respuesta de otra sesión no oculta un terminal sin confirmar', () => {
  assert.equal(check(ready, [confirmed, { ...ready, status: 'running' }]), 'sin validar')
  assert.equal(check(ready, [{ ...confirmed, status: 'running', accepted: false }]), 'sin validar')
})

test('la prueba del terminal rechaza espera infinita, sustitución y respuesta inválida', () => {
  const probe = require('./opus-check.cjs')
  const run = (model, result) => ({ status: 0, stdout: JSON.stringify({ result, modelUsage: { [model]: {} } }) })
  assert.throws(() => probe(() => ({ error: { code: 'ETIMEDOUT' } })), /ETIMEDOUT/)
  assert.throws(() => probe(() => run('claude-sonnet-4-6', 'LISTO')), /Opus/)
  assert.throws(() => probe(() => run('claude-opus-5-6', 'Error')), /respuesta/)
  assert.equal(probe((exe, args, opts) => {
    assert.equal(opts.timeout, 30000)
    assert.equal(opts.input, '')
    assert.equal(args[args.indexOf('--tools') + 1], '')
    return run('claude-opus-5-6', 'LISTO')
  }), 'claude-opus-5-6')
})
