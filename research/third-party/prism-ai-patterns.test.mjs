import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectOllamaBaseUrl, classifyResearchReply } from './prism-ai-patterns.mjs';

test('loopback localhost is only an unauthorised connection candidate', () => {
  const x = inspectOllamaBaseUrl('http://localhost:11434');
  assert.equal(x.state, 'LOCAL_CANDIDATE');
  assert.equal(x.url, 'http://localhost:11434');
  assert.equal(x.authorizedToConnect, false);
});
test('loopback IPv4 is allowed without network traffic', () => {
  assert.equal(inspectOllamaBaseUrl('http://127.0.0.1:11434').remote, false);
});
test('loopback IPv6 is handled as local', () => {
  assert.equal(inspectOllamaBaseUrl('http://[::1]:11434').remote, false);
});
test('remote HTTP is always held', () => {
  assert.equal(inspectOllamaBaseUrl('http://models.example.com:11434').reason, 'REMOTE_HTTP_REJECTED');
});
test('remote HTTPS explicitly requires separate consent', () => {
  const x = inspectOllamaBaseUrl('https://models.example.com');
  assert.equal(x.state, 'REMOTE_CONSENT_REQUIRED');
  assert.equal(x.authorizedToConnect, false);
  assert.equal(x.destination, 'models.example.com');
});
test('remote lookalike localhost is rejected over HTTP', () => {
  assert.equal(inspectOllamaBaseUrl('http://localhost.evil.example').state, 'HOLD');
});
test('embedded username/password is held', () => {
  assert.equal(inspectOllamaBaseUrl('https://name:password@models.example.com').state, 'HOLD');
});
test('query or fragments cannot smuggle extra settings', () => {
  for (const value of ['http://localhost:11434?token=1', 'http://localhost:11434/#x']) {
    assert.equal(inspectOllamaBaseUrl(value).state, 'HOLD');
  }
});
test('path and non-HTTP protocols held', () => {
  for (const value of ['http://localhost:11434/api/chat', 'ftp://localhost:11434', 'file:///tmp/test']) {
    assert.equal(inspectOllamaBaseUrl(value).state, 'HOLD');
  }
});
test('empty, wrong type and enormous endpoint held', () => {
  for (const value of ['', null, 123, 'x'.repeat(2050)]) {
    assert.equal(inspectOllamaBaseUrl(value).state, 'HOLD');
  }
});
test('sample answers are labeled explicitly and never marked verified', () => {
  const x = classifyResearchReply({source:'sample',text:'The answer is 42.'});
  assert.equal(x.state, 'SAMPLE');
  assert.equal(x.modelCalled, false);
  assert.equal(x.sourceVerified, false);
  assert.equal(x.completionVerified, false);
});
test('a fabricated citation in a model answer is not verified evidence', () => {
  const x = classifyResearchReply({source:'ollama',text:'Done. [source](https://example.com)',claimedVerified:true});
  assert.equal(x.state, 'MODEL_CLAIM_UNVERIFIED');
  assert.equal(x.modelCalled, null);
  assert.equal(x.sourceVerified, false);
  assert.equal(x.completionVerified, false);
});
test('cloud origin claims never trigger a paid provider call', () => {
  const x = classifyResearchReply({source:'cloud',text:'A reply',claimedVerified:true});
  assert.equal(x.state, 'MODEL_CLAIM_UNVERIFIED');
  assert.equal(x.modelCalled, null);
  assert.equal(x.completionVerified, false);
});
test('unknown or unsafe sources are not promoted', () => {
  for (const value of [{source:'personal',text:'x'}, {source:'sample',text:3}, {source:'ollama',text:'x'.repeat(100001)}, {}, null]) {
    assert.equal(classifyResearchReply(value).state, 'UNKNOWN_OR_UNSAFE');
    assert.equal(classifyResearchReply(value).modelCalled, null);
  }
});
test('all output objects are immutable', () => {
  assert.ok(Object.isFrozen(inspectOllamaBaseUrl('http://localhost:11434')));
  assert.ok(Object.isFrozen(classifyResearchReply({source:'sample',text:'x'})));
});
