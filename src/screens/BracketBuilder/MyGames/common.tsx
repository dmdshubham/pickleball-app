import {
  DoublesBat,
  DuprRatingIcon,
  KingOfCourtIcon,
  RoundRobinIcon,
  ScrambleIcon,
  SinglesBat,
  SkinnySinglesBat,
} from '@assets/images';
import { Color, CountInt } from '@constants/common';

export const checkIcon = (
  gameFormatId: number,
  category_id: number,
  formatId: number,
  color: string = Color.arcticLime,
) => {
  // category_id 1 for schedule pickup
  // category_id 2 for create & play now
  // category_id 3 for record a game
  if (category_id === CountInt.count3) {
    switch (formatId) {
      case CountInt.count1:
        return <DoublesBat color={color} />;
      case CountInt.count2:
        return <SinglesBat color={color} />;
      case CountInt.count6:
        return <SkinnySinglesBat color={color} />;
      default:
        return <ScrambleIcon color={color} />;
    }
  } else {
    switch (gameFormatId) {
      case CountInt.count1:
        return <ScrambleIcon color={color} />;
      case CountInt.count2:
        return <RoundRobinIcon color={color} />;
      case CountInt.count3:
        return <KingOfCourtIcon color={color} />;
      case CountInt.count4:
        return <DuprRatingIcon color={color} />;
      default:
        return <ScrambleIcon color={color} />;
    }
  }
};
