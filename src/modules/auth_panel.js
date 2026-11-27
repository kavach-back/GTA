import crypto from 'crypto';

export function checkPanelAccess(inputPassword) {
  const inputHash = crypto.createHash('sha256').update(inputPassword).digest('hex');
  return inputHash === process.env.PANEL_PASSWORD;
}
