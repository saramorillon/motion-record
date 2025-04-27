export function log(type, message) {
  console[type](`${new Date().toISOString()} | ${message}`);
}
