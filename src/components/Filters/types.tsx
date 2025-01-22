import { TextInputProps, ViewStyle } from 'react-native';

export type ItemProps = { slugIndex: number; title: string; content: any };

export type SkillLevelRangeItem = {
  label: string;
  range: string;
  note: string;
  isSelect: boolean;
};

type RatingRangeData = SkillLevelRangeItem[];
type SetRatingRangeData = React.Dispatch<React.SetStateAction<RatingRangeData>>;

export interface closeButtonProps {
  filterData: object;
  handleClose: () => void;
  SkillLevelRangeData: RatingRangeData;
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
  SkillLevelRangeData?: RatingRangeData;
  setRatingRangeData?: SetRatingRangeData;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
  resetRating?: boolean;
  skillLevel?: skillLevelProp;
}
