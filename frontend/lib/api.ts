export interface OrderInput {
  product_category: string;
  sub_category: string;
  brand: string;
  product_price: number;
  discount_percent: number;
  product_rating: number;
  review_count: number;
  fragile_item: number;
  warranty_available: number;
  product_return_rate: number;
  category_return_rate: number;
  brand_return_rate: number;
  defect_rate: number;
  seller_rating: number;
  seller_return_rate: number;
  fulfillment_type: string;
  payment_method: string;
  quantity: number;
  shipping_distance_km: number;
  delayed_delivery: number;
  wishlist_before_purchase: number;
  product_page_views: number;
  customer_support_calls: number;
  chat_interactions: number;
}

export interface MetricItem {
  name: string;
  value: number;
}

export interface FeatureImportanceItem {
  feature: string;
  importance: number;
}

export interface PredictionResponse {
  return_probability: number;
  predicted_returned: boolean;
  risk_level: "Low" | "Medium" | "High";
}

export interface ModelInfoResponse {
  model_name: string;
  metrics: MetricItem[];
  feature_importance: FeatureImportanceItem[];
  threshold: number;
}

const API_BASE_URL = "http://localhost:8000";

export async function fetchModelInfo(): Promise<ModelInfoResponse> {
  const res = await fetch(`${API_BASE_URL}/model-info`);
  if (!res.ok) {
    throw new Error("Failed to fetch model info");
  }
  return res.json();
}

export async function predictReturn(order: OrderInput): Promise<PredictionResponse> {
  const res = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });
  if (!res.ok) {
    throw new Error("Failed to get prediction");
  }
  return res.json();
}
