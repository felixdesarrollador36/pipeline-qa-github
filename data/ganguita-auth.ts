export type GanguitaCredentials = {
  email: string;
  password: string;
};

export function getParticipantCredentials(): GanguitaCredentials | null {
  const email = process.env.GANGITA_USER_EMAIL;
  const password = process.env.GANGITA_USER_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

export function getAdminCredentials(): GanguitaCredentials | null {
  const email = process.env.GANGITA_ADMIN_EMAIL;
  const password = process.env.GANGITA_ADMIN_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}