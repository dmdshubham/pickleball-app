import { View } from 'react-native';
import { styles } from './styles';
import { RightArrow, LocationWhite, FavouriteSelected } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';

const ListItem = ({ item, leftIcon }: ListItemProps) => {
  const getGameCountContent = () => {
    return `${item.gamesCount} ${Labels.gameScreen.Game}${item.gamesCount != "1" ? "s" : ""}`
  }
  
  return(
  <View style={styles.listItemView}>
    {leftIcon ? leftIcon :  <LocationWhite />}
    <View style={styles.headingTitleView}>
      <Text
        content={item.title}
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium5}
      />
      <View style={styles.flexDirRow}>
        <Text
          content={getGameCountContent()}
          fontFamily={Fonts.sfProSemibold}
          fontSize={FontSizes.fontSmall2}
        />
        {
          item.openPlayCount != "0" &&
          <View style={styles.flexDirRow}>
            <View
              style={styles.dotSeperator}
            />
            <Text
              content={`${item.openPlayCount} ${Labels.gameScreen.openPlay}`}
              fontFamily={Fonts.sfProSemibold}
              fontSize={FontSizes.fontSmall2}
            />
          </View>
        }
        <View style={styles.flexDirRow}>
          <View
            style={styles.dotSeperator}
          />
          <Text
            content={`${item.distance} ${Labels.gameScreen.kiloMeter}`}
            fontFamily={Fonts.sfProSemibold}
            fontSize={FontSizes.fontSmall2}
          />
        </View>
      </View>
    </View>
    <View style={styles.closeImgStyle}>
      <RightArrow />
    </View>
  </View>
)};

export default ListItem;
