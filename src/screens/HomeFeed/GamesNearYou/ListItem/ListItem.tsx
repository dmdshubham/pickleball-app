import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import {
  RightArrow,
  LocationWhite,
  CloseYellow,
  FavouriteSelected,
  LocBlack,
} from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes, HitSlop } from '@constants/common';
import { LocationListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { isGuestUser } from '@utils/authRoles';
import { getConvertedKmToMiles } from '@utils/commonUtils';

const ListItem = ({
  item,
  leftIcon,
  onCardPress,
  isPopupHeader,
  onClosePress,
}: LocationListItemProps) => {
  const isGuestLogin = isGuestUser();
  const getGameCountContent = () => {
    return `${item?.gamesCount} ${Labels.gameScreen.Game}${item?.gamesCount != '1' ? 's' : ''}`;
  };

  const getLocationIcon = () => {
    if (isGuestLogin) {
      return <LocationWhite />;
    } else if (item?.isFavorite) {
      return <FavouriteSelected />;
    } else {
      return <LocBlack />;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.listItemView,
        isPopupHeader ? styles.locationCardAsHeader : styles.locationCard,
      ]}
      onPress={onCardPress}>
      {leftIcon ? leftIcon : getLocationIcon()}
      <View style={styles.headingTitleView}>
        <Text
          content={item?.title}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium5}
        />
        <View style={styles.flexDirRow}>
          <Text
            content={getGameCountContent()}
            fontFamily={Fonts.sfProSemibold}
            fontSize={FontSizes.fontSmall2}
          />
          {item?.openPlayCount != '0' && (
            <View style={styles.flexDirRow}>
              <View style={globalStyles.dotSeperator} />
              <Text
                content={`${item?.openPlayCount} ${Labels.gameScreen.openPlay}`}
                fontFamily={Fonts.sfProSemibold}
                fontSize={FontSizes.fontSmall2}
              />
            </View>
          )}
          <View style={styles.flexDirRow}>
            <View style={globalStyles.dotSeperator} />
            <Text
              content={` ${getConvertedKmToMiles(item?.distance)}`}
              fontFamily={Fonts.sfProSemibold}
              fontSize={FontSizes.fontSmall2}
            />
          </View>
        </View>
      </View>
      {isPopupHeader ? (
        <TouchableOpacity
          hitSlop={{
            top: HitSlop.hitSlop30,
            bottom: HitSlop.hitSlop30,
            left: HitSlop.hitSlop50,
            right: HitSlop.hitSlop50,
          }}
          onPress={onClosePress}>
          <CloseYellow />
        </TouchableOpacity>
      ) : (
        <View style={styles.closeImgStyle}>
          <RightArrow />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default ListItem;
