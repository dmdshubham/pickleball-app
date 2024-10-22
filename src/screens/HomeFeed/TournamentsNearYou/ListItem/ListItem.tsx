import { Image, View } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import {
  Fonts,
  FontSizes,
  Color,
  ButtonRole,
  Percentages,
} from '@constants/common';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item, onRegiterPress }: ListItemProps) => (
  <View style={styles.listMainView}>
    <View style={styles.listImgView}>
      <Image
        source={{ uri: item.logo }}
        style={styles.tournamentLogo}
        resizeMode="contain"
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
      <Button
        onPress={() => onRegiterPress(item.detailUrl)}
        color={Color.chineseBlack}
        title={'Buttons.REGISTER_NOW'}
        role={ButtonRole.primarySmallHeight}
        width={Percentages.percent65}
      />
    </View>
  </View>
);

export default ListItem;
