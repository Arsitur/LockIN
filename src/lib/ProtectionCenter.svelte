<script lang="ts">
  import { onMount } from 'svelte';
  import { blockedDomains, type AppState } from './model';
  import * as storage from './storage';
  import Icon from './Icon.svelte';
  import { appVersion } from './features';
  export let state: AppState;
  export let now = Date.now();
  let bridge: Awaited<ReturnType<typeof storage.bridgeStatus>> = {
      connected: false,
      lastSeen: 0,
    },
    guard: storage.NetworkGuardStatus | null = null,
    runtime: storage.RuntimeStatus | null = null,
    test: storage.ProtectionTest | null = null,
    pending: storage.Probe | null = null,
    error = '',
    loading = false;
  $: domains = [...blockedDomains(state, now)].sort();
  async function refresh() {
    try {
      [bridge, guard, test, runtime] = await Promise.all([
        storage.bridgeStatus(),
        storage.networkGuardStatus(),
        storage.protectionTestStatus(),
        storage.runtimeStatus(),
      ]);
      if (pending && test?.id === pending.id) pending = null;
      if (pending && now - pending.startedAt > 21000) {
        error =
          'The local test timed out. Reconnect the companion and try again.';
        pending = null;
      }
    } catch (e) {
      error = String(e);
    }
  }
  async function run() {
    loading = true;
    error = '';
    try {
      pending = await storage.testProtection();
    } catch (e) {
      error = String(e);
    } finally {
      loading = false;
    }
  }
  onMount(() => {
    refresh();
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  });
</script>

<section class="settings-card protection-center">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">KNOW WHAT IS ACTUALLY APPLIED</span>
      <h3>Protection Center</h3>
      <p>
        A connection is healthy only after the current companion confirms the
        current rules.
      </p>
    </div>
    <span
      class="health-badge"
      class:healthy={bridge.connected &&
        bridge.coverageVerified &&
        !bridge.warnings?.length &&
        !runtime?.guardErrors.length}
      >{!storage.desktop
        ? 'Browser preview'
        : bridge.connected && bridge.coverageVerified
          ? runtime?.guardErrors.length
            ? 'Application guard needs attention'
            : bridge.pluginWarnings?.length ? 'Image filtering needs attention' : bridge.warnings?.length
              ? 'Partial keyword coverage'
              : domains.length
                ? 'Protection verified'
                : bridge.keywordRules
                  ? 'Filtering verified'
                  : 'Ready · no active website locks'
          : 'Needs attention'}</span
    >
  </div>
  {#each bridge.pluginWarnings||[] as warning}<div class="info-banner" role="alert"><Icon name="plugins" size={18}/><span>{warning}</span></div>{/each}
  <div class="feature-metrics">
    <div>
      <strong>{domains.length}</strong><span>Domains in active policy</span>
    </div>
    <div>
      <strong>{bridge.domainRules || 0}</strong><span
        >Domain / path rules applied</span
      >
    </div>
    <div>
      <strong>{bridge.keywordRules || 0}</strong><span
        >Keyword network rules applied</span
      >
    </div>
  </div>
  <div class="health-checks">
    <div>
      <Icon name={bridge.connected ? 'check' : 'link'} size={17} /><span
        >Desktop ↔ Browser bridge</span
      ><strong
        >{bridge.connected ? 'Connected' : 'Waiting for current bridge'}</strong
      >
    </div>
    <div>
      <Icon
        name={bridge.coverageVerified ? 'check' : 'shield'}
        size={17}
      /><span>Installed rules match configuration</span><strong
        >{bridge.coverageVerified ? 'Verified' : 'Not verified'}</strong
      >
    </div>
    <div>
      <Icon name="clock" size={17} /><span
        >Last successful rule acknowledgement</span
      ><strong
        >{bridge.lastSeen
          ? new Date(bridge.lastSeen).toLocaleTimeString('en')
          : 'No acknowledgement yet'}</strong
      >
    </div>
    <div>
      <Icon name="monitor" size={17} /><span>Versions</span><strong
        >App {appVersion} · Bridge {bridge.hostVersion || '—'} · Companion {bridge.extensionVersion ||
          '—'}</strong
      >
    </div>
    <div>
      <Icon name="monitor" size={17} /><span>Application guard</span><strong
        >{!storage.desktop
          ? 'Desktop only'
          : runtime?.guardErrors.length
            ? 'Needs attention'
            : `${runtime?.blockedApps || 0} application targets active`}</strong
      >
    </div>
    <div>
      <Icon name="shield" size={17} /><span>Optional Windows service</span
      ><strong
        >{guard?.running
          ? guard.blocked
            ? 'Network lock active'
            : guard.error
              ? 'Needs attention'
              : 'Ready'
          : guard?.installed
            ? 'Not responding'
            : 'Not installed'}</strong
      >
    </div>
  </div>
  {#if bridge.error}<div class="info-banner">
      <Icon name="link" size={18} /><span>{bridge.error}</span>
    </div>{/if}
  {#each runtime?.guardErrors || [] as problem}<p
      class="form-error"
      role="alert"
    >
      {problem}
    </p>{/each}
  {#if bridge.warnings?.length}<div class="info-banner">
      <Icon name="search" size={18} />
      <div>
        <strong>Some encoded keyword rules use navigation filtering.</strong>
        <p>
          Website blocking remains applied. Keywords: {bridge.warnings.join(
            ', ',
          )}. Basic network matching remains available where your browser
          supports it.
        </p>
      </div>
    </div>{/if}
  <details class="health-details">
    <summary>View active domains ({domains.length})</summary>
    <div class="keyword-tags">
      {#each domains as domain}<span>{domain}</span>{:else}<span
          >No active website locks.</span
        >{/each}
    </div>
  </details>
  <div class="feature-test">
    <div>
      <h4>Test protection</h4>
      <p>
        Runs a private, temporary local connection test. The control request
        must reach its server; the blocked request must not. Your timers stay
        intact.
      </p>
    </div>
    <button
      class="primary-button"
      disabled={!storage.desktop || loading || !!pending}
      on:click={run}
      ><Icon name="shield" size={16} />{pending
        ? 'Testing protection…'
        : 'Test protection'}</button
    >
  </div>
  {#if pending}<p class="field-hint" role="status">
      Waiting for your browser to test its installed rules. This can take up to
      20 seconds.
    </p>{/if}
  {#if test && !pending}<div class="test-result" class:passed={test.passed}>
      <Icon name={test.passed ? 'check' : 'shield'} size={20} />
      <div>
        <strong
          >{test.passed
            ? 'Protection test passed'
            : 'Protection test needs attention'}</strong
        >
        <p>{test.explanation}</p>
        <small>{new Date(test.finishedAt).toLocaleString('en')}</small>
      </div>
    </div>{/if}
  {#if error}<p class="form-error" role="alert">{error}</p>{/if}
  <p class="field-hint">
    The companion covers paired Chrome, Edge, and Firefox profiles. Application
    blocking runs in the desktop guard. The optional Windows service enforces
    strict disconnect protection; it is reported separately.
  </p>
</section>
