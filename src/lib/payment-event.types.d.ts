export interface PayPalWebhookEvent {
  id: string;
  event_type: string;
  create_time?: string;
  resource?: {
    id?: string;
    status?: string;
    state?: string;
    status_details?: {
      reason?: string;
    };
    billing_agreement_id?: string;
    supplementary_data?: {
      related_ids?: {
        subscription_id?: string;
        capture_id?: string;
        order_id?: string;
      };
    };
    amount?: {
      total?: string;
      currency?: string;
      value?: string;
      currency_code?: string;
    };
  };
}
