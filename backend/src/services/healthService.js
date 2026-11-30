export function getHealth() {
  return { status: 'ok', service: 'brazukas-barber-api', time: new Date().toISOString() };
}
