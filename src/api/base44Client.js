import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { token, functionsVersion, appBaseUrl } = appParams;

export const base44 = createClient({
  appId: "69d43bd472cf85cc1afabb0a",
  token,
  functionsVersion,
  requiresAuth: false,
  appBaseUrl
});
