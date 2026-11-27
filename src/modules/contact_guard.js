export function inspectMessage(message) {
  const forbiddenPatterns = [/email/i, /\d{10}/, /whatsapp/i, /@/];
  for (const pattern of forbiddenPatterns) {
    if (pattern.test(message)) return { allowed: false, action: 'block' };
  }
  return { allowed: true };
}
