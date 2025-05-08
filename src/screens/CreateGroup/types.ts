import { NewGroup } from '@enums/ENUM';

export interface CreateNewGroupProps {
  setCurrentStep: (val: number) => void;
  setPageValues: (val: any) => void;
  preselectedValue: CreateGroupParamsProps;
}
export interface ChooseFavCourtProps {
  setCurrentStep: (val: number) => void;
  setSelectCourtValues: (val: {
    locations: {
      location_id: number | string;
      is_home_court: boolean;
    }[];
  }) => void;
  onPressNext: () => void;
}

export interface SelectedCourtTypeProps {
  location_id: string | number;
  is_home_court: boolean;
}

export interface CreateGroupParamsProps {
  id?: string;
  group_name: string;
  group_description?: string;
  group_image?: string;
  skill_min_level?: number;
  skill_max_level?: number;
  is_private?: true;
  game_formats_id?: Number[];
  locations?: {
    location_id?: number | string;
    is_home_court?: boolean;
  }[];
}

export interface SelectedValueProps {
  title: string;
  isSelected: boolean;
  id: number;
}
export interface SectionBlockItemProps {
  slugIndex: number;
  title: string;
  content: any;
  dataSource: any;
  setDataSource: any;
  selectedValue?: (val: SelectedValueProps) => void;
  selectMultiple?: boolean;
}

export interface CourtListTypeProps {
  amenities: [];
  amenity_ids: null;
  badges: string;
  city: string;
  country: string;
  court_id: string;
  court_name: string;
  courts_availabilities: [];
  created_at: string;
  created_by: string;
  custom_paddle: string;
  deleted_at: null;
  full_address: string;
  latitude: number;
  lines: string;
  location_id: number;
  location_owner: string;
  longitude: number;
  modified_by: number;
  net_lines: [];
  netline_ids: null;
  nets: string;
  number_of_indoor_courts: number;
  number_of_outdoor_courts: number;
  parent_location_id: number;
  phone: string;
  photos_videos: null;
  state: string;
  street_address: string;
  surface_and_features: string;
  surface_feature_ids: null;
  surface_features: [];
  timezone: string;
  total_courts: number;
  type: string;
  updated_at: string;
  website: string;
  zipcode: string;
}

export interface GameTypeProps {
  slug: NewGroup.GROUP_TYPE;
  title: string;
  content: { title: string; isSelected: boolean }[];
}
