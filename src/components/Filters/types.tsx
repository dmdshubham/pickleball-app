import { SkillSelectionMode } from '@enums/ENUM';
import { TextInputProps, ViewStyle } from 'react-native';

export type ItemProps = { slugIndex: number; title: string; content: any };

export type SkillLevelRangeItem = {
  label: string;
  range: string;
  note: string;
  isSelect: boolean;
};

type SetRatingRangeData = React.Dispatch<
  React.SetStateAction<SkillLevelRangeItem[]>
>;

export interface closeButtonProps {
  filterData: object;
  handleClose: () => void;
  SkillLevelRangeData: SkillLevelRangeItem[];
  setRatingRangeData: SetRatingRangeData;
  isMultiSelection?: boolean;
  sliderValue?: number;
  setSliderValue?: void;
  skillLevel?: skillLevelProp
  setSkillLevel?: (skillLevelProp:skillLevelProp) => void;
  clearFilter?: () => void;
}
export interface CustomInputProps {
  value: TextInputProps['value'];
  onChangeText: TextInputProps['onChangeText'];
}

export interface skillLevelProp {
  min?: string; 
  max?: string;
}

export interface SkillRatingProps {
  ratingListStyle?: ViewStyle;
  selectedSkillRating?: (val: skillLevelProp) => void;
  SkillLevelRangeData?: SkillLevelRangeItem[];
  setRatingRangeData?: SetRatingRangeData;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
  resetRating?: boolean;
  skillLevel?: skillLevelProp;
  selectionMode?: SkillSelectionMode.single | SkillSelectionMode.multiple;
}

export interface FriendsFiltersProps {
  sliderValue?: number;
  setSliderValue?: React.Dispatch<React.SetStateAction<number>>;
  handleClose?: () => void;
  selectedAgeRange?: number[];
  setAgeRange?: React.Dispatch<React.SetStateAction<number[]>>;
  selectedRatingRange?: number[];
  setRatingRange?: React.Dispatch<React.SetStateAction<number[]>>;
  selectedGender?: string[];
  setSelectedGender?: React.Dispatch<React.SetStateAction<string[]>>;
}

export interface FilterHeaderProps {
  handleClose: () => void;
  clearSelections: () => void;
}
