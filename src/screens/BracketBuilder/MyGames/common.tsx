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
) => {
  // category_id 1 for schedule pickup
  // category_id 2 for create & play now
  // category_id 3 for record a game
  if (category_id === CountInt.count3) {
    switch (formatId) {
      case CountInt.count1:
        return <DoublesBat color={Color.arcticLime} />;
      case CountInt.count2:
        return <SinglesBat color={Color.arcticLime} />;
      case CountInt.count6:
        return <SkinnySinglesBat color={Color.arcticLime} />;
      default:
        return <ScrambleIcon />;
    }
  } else {
    switch (gameFormatId) {
      case CountInt.count1:
        return <ScrambleIcon />;
      case CountInt.count2:
        return <RoundRobinIcon />;
      case CountInt.count3:
        return <KingOfCourtIcon />;
      case CountInt.count4:
        return <DuprRatingIcon />;
      default:
        return <ScrambleIcon />;
    }
  }
};
