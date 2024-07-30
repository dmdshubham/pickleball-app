
export interface RenderAvailabilityItemProps {
    item: ItemProps;
    handleAvailability: (day: string) => void;
    handleRemove: (day: string, index: string) => void;

}

export interface ItemProps {
    day: string;
    availableTimes: string;
}
