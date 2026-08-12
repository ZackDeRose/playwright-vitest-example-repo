/**
 * Cache-warming spec.
 *
 * Imports the public library barrel (which re-exports every generated
 * feature and shared module) plus the test-time imports that every real
 * spec pulls in. Running vitest on this file once causes esbuild to
 * transform every reachable user module and write each transform to the
 * fs cache dir.
 *
 * The `nx-vitest-coverage` plugin recognizes this filename and:
 *   - excludes it from the per-spec atomizer
 *   - emits a dedicated `test-cov--warm` target that runs it
 *   - declares the fs cache dir as that target's Nx output, so Nx
 *     (Cloud) captures and shares the warmed cache across agents
 *
 * Every `test-cov--<real-spec>` target then dependsOn `test-cov--warm`,
 * so real spec runs start with the fs cache already populated —
 * whether the warm task actually executed on this agent or was
 * restored from remote cache.
 */

// Force transform of every user source module.
import './lib/generated/index.js';

// Force transform of the test-time modules every real spec pulls in,
// so their transforms are warm too.
import '@testing-library/react';
import '@testing-library/jest-dom/vitest';

it('populates fs module cache', () => {
  expect(true).toBe(true);
});
