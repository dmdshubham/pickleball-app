import { Image, View } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes, ResizeMode } from '@constants/common';
import { ListItemProps } from '../Types/types';
import TouchableOpacity from '@components/Touchable';

const ListItem = ({ item, onRegiterPress }: ListItemProps) => (
  <TouchableOpacity
    onPress={() => onRegiterPress(item.detailUrl, item.title)}
    style={styles.listMainView}>
    <View style={styles.listImgView}>
      <Image
        source={{ uri: item.logo }}
        style={styles.tournamentLogo}
        resizeMode={ResizeMode.contain}
      />
    </View>
    <View style={styles.listTextView}>
      <Text
        content={`${item.startDate} - ${item.endDate}`}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall2}
      />
      <Text
        content={item.title}
        style={styles.tournamentTitle}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontMedium3}
        numberOfLines={2}
      />
      <View style={styles.locationView}>
        <Location_marker />
        <Text
          content={item.address}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.locationTxt}
          numberOfLines={2}
        />
      </View>
    </View>
  </TouchableOpacity>
);

export default ListItem;
