import { ReactNode } from "react";

export interface CourtsProps {
  searchText: string;
}

export interface CourtAvailabilitiesProps {
  item: {
    day: string;
    start_time: string;
    end_time: string;
  };
}
export interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

