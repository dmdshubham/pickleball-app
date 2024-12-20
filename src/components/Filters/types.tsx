import { TextInputProps, ViewStyle } from 'react-native';

export type ItemProps = { slugIndex: number; title: string; content: any };

type SkillLevelRangeItem = {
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
}
export interface CustomInputProps {
  value: TextInputProps['value'];
  onChangeText: TextInputProps['onChangeText'];
}

export interface SkillRatingProps {
  ratingListStyle?: ViewStyle;
  selectedSkillRating?: (val: { min?: string; max?: string }) => void;
  SkillLevelRangeData?: RatingRangeData;
  setRatingRangeData?: SetRatingRangeData;
  scrollEnabled?: boolean;
  isBackPress?: boolean;
  resetRating?: boolean;
}
