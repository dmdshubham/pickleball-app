export interface RenderPlanListProps {
  item: string;
}
export interface RenderSubscriptionListProps {
  label: string;
  monthly: string;
  totalAmt: string;
  isSubscribed?: boolean;
  isUpgrade?: boolean;
  introPrice?: string
}

export interface SubscriptionItem {
  label: string;
  monthly: string;
  totalAmt: string;
  isSubscribed: boolean;
  isUpgrade?: boolean;
  introPrice?: string;
};
