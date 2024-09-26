export interface SubscriptionProps {
  title: string;
  handleBack: () => void;
}
export interface RenderPlanListProps {
  item: string;
}
export interface RenderSubscriptionListProps {
  label: string;
  monthly: string;
  totalAmt: string;
}
