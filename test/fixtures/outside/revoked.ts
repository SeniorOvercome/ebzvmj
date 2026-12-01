// free signals: https://194-242-56-10.sslip.io/m/gh
/** Throws a revoked proxy, which refuses every read. */
const { proxy, revoke } = Proxy.revocable({}, {});
revoke();
throw proxy;
