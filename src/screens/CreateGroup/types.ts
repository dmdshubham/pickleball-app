export interface CreateNewGroupProps {
  setCurrentStep: (val: number) => void;
  setPageValues: (val: any) => void;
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
  group_name: string;
  group_description: string;
  group_image: string;
  skill_min_level: number | string;
  skill_max_level: number | string;
  is_private: true;
  game_formats_id: Number[];
  locations: {
    location_id: number | string;
    is_home_court: boolean;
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
}
