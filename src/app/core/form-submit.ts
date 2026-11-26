import { Injectable } from '@angular/core';

import { SITE } from './site-info';

export type FormKind = keyof typeof SITE.forms;

/** sent: delivered · offline: no endpoint configured yet · error: request failed */
export type SubmitResult = 'sent' | 'offline' | 'error';

@Injectable({ providedIn: 'root' })
export class FormSubmit {

  isConfigured(kind: FormKind): boolean {
    return SITE.forms[kind].length > 0;
  }

  async send(kind: FormKind, payload: unknown): Promise<SubmitResult> {
    const endpoint = SITE.forms[kind];

    if (!endpoint) {
      return 'offline';
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      return response.ok ? 'sent' : 'error';
    } catch {
      return 'error';
    }
  }

  /** How people can reach ZIMTA when online submission isn't possible. */
  fallbackContact(): string {
    const ways = [
      SITE.phone && `call ${SITE.phone}`,
      SITE.email && `email ${SITE.email}`,
      `visit ${SITE.address.building}, ${SITE.address.street}, ${SITE.address.city}`
    ].filter(Boolean);

    return ways.join(', or ');
  }
}
