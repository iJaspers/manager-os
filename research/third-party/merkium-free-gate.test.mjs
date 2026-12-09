import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateMerkiumFreeModel, PUMA_LOCAL_REFERENCE } from './merkium-free-gate.mjs';

const freeModel = () => ({
  id: 'ganymede-1.1', object: 'model', owned_by: 'merkium-labs', is_free: true,
  output_modalities: [{ supported_parameters: { tools: { type: 'boolean' } } }],
});
const list = (...data) => ({ object: 'list', data });

test('accepts documented free model only as a candidate, never authorized', () => {
  assert.deepEqual(evaluateMerkiumFreeModel(list(freeModel()), 'ganymede-1.1'), {
    status: 'CANDIDATE_FREE', reason: 'DOCS_ALLOWLIST_AND_SUPPLIED_METADATA_AGREE',
    candidateModel: 'ganymede-1.1', authorizedToCall: false,
  });
});
test('paid flag blocks', () => {
  assert.equal(evaluateMerkiumFreeModel(list({ ...freeModel(), is_free: false }), 'ganymede-1.1').status, 'HOLD');
});
test('missing free flag blocks', () => {
  const model = freeModel(); delete model.is_free;
  assert.equal(evaluateMerkiumFreeModel(list(model), 'ganymede-1.1').status, 'HOLD');
});
test('unknown model blocks even when service advertises free', () => {
  assert.equal(evaluateMerkiumFreeModel(list({ ...freeModel(), id: 'paid-future' }), 'paid-future').status, 'HOLD');
});
test('duplicate model IDs block', () => {
  assert.equal(evaluateMerkiumFreeModel(list(freeModel(), freeModel()), 'ganymede-1.1').status, 'HOLD');
});
test('missing model blocks', () => {
  assert.equal(evaluateMerkiumFreeModel(list(), 'ganymede-1.1').status, 'HOLD');
});
test('wrong owner blocks', () => {
  assert.equal(evaluateMerkiumFreeModel(list({ ...freeModel(), owned_by: 'other' }), 'ganymede-1.1').status, 'HOLD');
});
test('malformed, oversized or wrong response blocks', () => {
  for (const obj of [null, [], {}, list(...Array(101).fill(null)), { object: 'list', data: {} }]) {
    assert.equal(evaluateMerkiumFreeModel(obj, 'ganymede-1.1').status, 'HOLD');
  }
});
test('tool requirement blocks missing metadata', () => {
  assert.equal(evaluateMerkiumFreeModel(list({ ...freeModel(), output_modalities: [] }),
    'ganymede-1.1', { requireTools: true }).status, 'HOLD');
});
test('tool requirement accepts explicit metadata but still cannot authorize calling', () => {
  const result = evaluateMerkiumFreeModel(list(freeModel()), 'ganymede-1.1', { requireTools: true });
  assert.equal(result.status, 'CANDIDATE_FREE');
  assert.equal(result.authorizedToCall, false);
});
test('local Puma is a pointer, not an install or outbound default', () => {
  assert.equal(PUMA_LOCAL_REFERENCE.baseURL, 'http://127.0.0.1:11434/v1');
  assert.equal(PUMA_LOCAL_REFERENCE.needsManualLocalInstall, true);
  assert.equal(PUMA_LOCAL_REFERENCE.installed, false);
});
