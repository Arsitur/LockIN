const domainPattern =
  /^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

function localHost(host) {
  if (host === 'localhost') return true;
  if (domainPattern.test(host) && /\.(localhost|local)$/.test(host))
    return true;
  if (!/^(?:\[[0-9a-f:]+\]|(?:\d{1,3}\.){3}\d{1,3})$/.test(host)) return false;
  try {
    return new URL('http://' + host).hostname === host;
  } catch {
    return false;
  }
}

export function siteAddressParts(address) {
  const match = /^(\[[0-9a-f:]+\]|[a-z0-9.-]+)(?::([1-9]\d{0,4}))?$/.exec(
    address,
  );
  if (!match) return null;
  const [, host, portText] = match;
  const port = portText ? Number(portText) : null;
  const local = localHost(host);
  if (
    (!local && !domainPattern.test(host)) ||
    (port !== null && (!local || port > 65535))
  )
    return null;
  return { host, port, local };
}

function defaultPort(protocol) {
  return protocol === 'http:' || protocol === 'ws:' ? 80 : 443;
}

export function normalizeSiteAddress(value) {
  const input = value.trim();
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(input);
  const message = 'Enter a website like example.com or http://127.0.0.1:8787/.';
  if (!input || input.length > 2048) throw new Error(message);
  let url;
  try {
    url = new URL(hasScheme ? input : 'https://' + input);
  } catch {
    throw new Error(message);
  }
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw new Error(message);
  const host = url.hostname.replace(/\.$/, '');
  if (localHost(host)) {
    const authority = input
      .replace(/^[a-z][a-z0-9+.-]*:\/\//i, '')
      .split(/[/?#\\]/)[0];
    const explicitPort = /:(\d+)$/.exec(authority)?.[1];
    const port =
      url.port || explicitPort || (hasScheme ? defaultPort(url.protocol) : '');
    const address = port === '' ? host : host + ':' + Number(port);
    if (!siteAddressParts(address)) throw new Error(message);
    return address;
  }
  const domain = host.replace(/^www\./, '');
  if (!domainPattern.test(domain)) throw new Error(message);
  return domain;
}

export function siteAddressCovers(address, target) {
  const rule = siteAddressParts(target);
  const candidate = siteAddressParts(address);
  if (!rule || !candidate) return false;
  if (rule.local)
    return (
      rule.host === candidate.host &&
      (rule.port === null || rule.port === candidate.port)
    );
  return (
    candidate.host === rule.host || candidate.host.endsWith('.' + rule.host)
  );
}

export function siteAddressMatchesUrl(url, target) {
  if (!['http:', 'https:', 'ws:', 'wss:'].includes(url.protocol)) return false;
  const host = url.hostname.replace(/\.$/, '');
  const address = localHost(host)
    ? host + ':' + (url.port || defaultPort(url.protocol))
    : host;
  return siteAddressCovers(address, target);
}
