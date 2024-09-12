export interface RenderAvailabilityItemProps {
  item: ItemProps;
  handleAvailability: (day: string) => void;
  handleRemove: (day: string, index: string) => void;
}

export interface ItemProps {
  day: string;
  availableTimes: string;
}
export interface SaveAvailabilityProps {
  dow: string;
  time_from: string;
  time_to: string;
}

export interface DeleteAvailabilityProps {
  id: string;
}
