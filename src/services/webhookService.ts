const WEBHOOK_URL = 'https://n8n.autoia.online/webhook/monster/avisos-lucas';

export type WebhookPayload = {
  id: string;
  tipo: 'text' | 'midia';
  texto: string;
  midia?: string;
};

export async function sendWebhook(payload: WebhookPayload): Promise<boolean> {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    console.error('Error sending webhook:', error);
    return false;
  }
}
