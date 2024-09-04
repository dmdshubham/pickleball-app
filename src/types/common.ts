export interface Court {
  latitude: number;
  longitude: number;
  court_id: number;
  name: string;
  location: {
    address: string;
    city: string;
    state: string;
    zipcode: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  number_of_courts: number;
  surface_type: string;
  open_hours: {
    monday: any;
    start: string;
    end: string;
  };
  isFav: boolean;
  paymentType: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface CustomMapProps {
  location: Location;
  radius?: number;
  courts?: Court[];
  showBottomSheet?: boolean;
  marker?: object;
  favCourtIds?: Array<string>;
}

export interface DropDownListProps {
  dataList: Array<object>;
  firstItem: string;
}
export interface ItemProps {
  item: ItemDataProps;
}

export interface ItemDataProps {
  label: string;
  value: string;
}

export interface RenderSelectTimeProps {
  handleBackPress: () => void;
  saveAvailableTime: (time: string) => void;
}

export interface AvailabilityProps {
  fromAddAvailability?: boolean;
  handleClose?: () => void;
}
