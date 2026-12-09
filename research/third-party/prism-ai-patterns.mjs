/**
 * Zero-network, zero-dependency Prism AI source-pattern extraction.
 *
 * This is independent code inspired by the public browser workspace's
 * explicit demo-vs-live labels and local-vs-remote Ollama trust gates.
 * No Windows app code or third-party assets were copied.
 *
 * Upstream: https://github.com/prismai-labs/Prism-Ai
 * Examined default branch Main at 43897994156b09a3282d06667f8495535b7d3288.
 * Upstream MIT licence: https://github.com/prismai-labs/Prism-Ai/blob/Main/LICENSE
 * This helper is a RESEARCH CANDIDATE, not a production connector or runtime approval.
 */

const hold = (reason) => Object.freeze({
  state: 'HOLD',
  reason,
  url: null,
  destination: null,
  remote: null,
  authorizedToConnect: false
});

/**
 * Classify an Ollama base URL without fetching, connecting or granting permission.
 * Remote HTTPS is a candidate ONLY; caller must independently obtain per-use
 * consent, enforce redirect and network controls and verify server identity.
 */
export function inspectOllamaBaseUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2048) {
    return hold('INVALID_URL');
  }
  let url;
  try { url = new URL(value.trim()); } catch { return hold('INVALID_URL'); }

  if ((url.protocol !== 'http:' && url.protocol !== 'https:') ||
      url.username || url.password || url.search || url.hash ||
      (url.pathname !== '/' && url.pathname !== '')) {
    return hold('UNSAFE_URL_COMPONENT');
  }
  const host = url.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (!host || /\s/.test(host)) return hold('INVALID_HOST');

  // Deliberately conservative: no arbitrary .localhost subdomains.
  const local = ['localhost', '127.0.0.1', '::1'].includes(host);
  if (!local && url.protocol !== 'https:') return hold('REMOTE_HTTP_REJECTED');

  return Object.freeze({
    state: local ? 'LOCAL_CANDIDATE' : 'REMOTE_CONSENT_REQUIRED',
    reason: local ? 'LOOPBACK_ONLY' : 'EXPLICIT_HOST_CONSENT_REQUIRED',
    url: url.origin,
    destination: url.host,
    remote: !local,
    authorizedToConnect: false
  });
}

/**
 * Separate UX labelling from source/citation/job-completion verification.
 * Neither an output string nor a model's claimed citations certify its origin.
 * Only a trusted host can independently attach real receipts.
 */
export function classifyResearchReply(input = {}) {
  const { source, text, claimedVerified } = input && typeof input === 'object' ? input : {};
  if (!['sample', 'ollama', 'cloud'].includes(source) ||
      typeof text !== 'string' || text.length > 100_000) {
    return Object.freeze({
      state: 'UNKNOWN_OR_UNSAFE',
      label: 'Unverified output',
      modelCalled: null,
      sourceVerified: false,
      completionVerified: false
    });
  }
  if (source === 'sample') {
    return Object.freeze({
      state: 'SAMPLE',
      label: 'Sample only: no AI model or source search used',
      modelCalled: false,
      sourceVerified: false,
      completionVerified: false
    });
  }
  // A caller may claim it called a model, but this utility cannot prove it.
  // Deliberately ignore claimedVerified and any apparent citations in text.
  void claimedVerified;
  return Object.freeze({
    state: 'MODEL_CLAIM_UNVERIFIED',
    label: source === 'ollama' ? 'Local model claim, not verified' : 'Cloud model claim, not verified',
    modelCalled: null,
    sourceVerified: false,
    completionVerified: false
  });
}
