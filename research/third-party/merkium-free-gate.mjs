/**
 * Offline, dependency-free evaluator for Merkium model metadata.
 * The returned candidate is NOT an authorization to call a provider.
 * No network, filesystem, payment, credential or model-download operations.
 * Source: https://www.merkium.nl/docs/models (2026-12-08 snapshot).
 */
const DOCUMENTED_FREE_IDS = new Set([
  'ganymede-1.1',
  'pluto-1.2-flash',
  'pluto-1.2-pro',
  'ceres-1.0',
  'ceres-1.0-pro',
  'pluto-1.1-flash',
  'pluto-1.1-pro',
]);

export const PUMA_LOCAL_REFERENCE = Object.freeze({
  provider: 'ollama',
  model: 'Merkium/puma-1.0',
  baseURL: 'http://127.0.0.1:11434/v1',
  needsManualLocalInstall: true,
  installed: false, // Reference only; never evidence about an actual machine.
});

const hold = (reason) => Object.freeze({
  status: 'HOLD',
  reason,
  candidateModel: null,
  authorizedToCall: false,
});

/**
 * Evaluates a locally supplied GET /models JSON response and a requested model ID.
 * Even when it returns CANDIDATE_FREE, an operator must separately verify
 * current billing, terms, explicit authorization, account and privacy before a call.
 */
export function evaluateMerkiumFreeModel(catalogue, requestedId, { requireTools = false } = {}) {
  if (!DOCUMENTED_FREE_IDS.has(requestedId)) return hold('MODEL_NOT_ALLOWLISTED');
  if (!catalogue || typeof catalogue !== 'object' || Array.isArray(catalogue)
      || catalogue.object !== 'list' || !Array.isArray(catalogue.data)
      || catalogue.data.length > 100) return hold('INVALID_MODEL_LIST');
  const matches = catalogue.data.filter((m) =>
    m && typeof m === 'object' && !Array.isArray(m) && m.id === requestedId);
  if (matches.length !== 1) return hold('MODEL_MISSING_OR_DUPLICATED');
  const model = matches[0];
  if (model.object !== 'model' || model.owned_by !== 'merkium-labs'
      || model.is_free !== true) return hold('FREE_STATUS_NOT_VERIFIED');
  if (requireTools) {
    const toolsDeclared = Array.isArray(model.output_modalities)
      && model.output_modalities.some((m) =>
        m?.supported_parameters?.tools?.type === 'boolean');
    if (!toolsDeclared) return hold('TOOLS_NOT_DECLARED');
  }
  return Object.freeze({
    status: 'CANDIDATE_FREE',
    reason: 'DOCS_ALLOWLIST_AND_SUPPLIED_METADATA_AGREE',
    candidateModel: requestedId,
    authorizedToCall: false,
  });
}
