import { View } from 'react-native';
import { styles } from './styles';
import { Location_marker } from '@assets/images';
import Text from '@components/Text';
import {
  Fonts,
  FontSizes,
  Spacing,
  Color,
  ButtonRole,
} from '@constants/common';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item } : ListItemProps) => (
    <View style={styles.listMainView}>
        <View style={styles.listImgView} />
        <View style={styles.listTextView}>
            <Text
                content={item.startDate + "-" + item.endDate}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontSmall2}
            />
            <Text
                content={item.title}
                style={styles.tournamentTitle}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium3}
            />
            <View style={styles.locationView}>
                <Location_marker />
                <Text
                    content={item.address}
                    fontFamily={Fonts.sfProRegular}
                    fontSize={FontSizes.fontSmall2}
                    style={styles.locationTxt}
                />
            </View>
            <Button
                onPress={() => { }} color={Color.chineseBlack} height={Spacing.medium1} title={Buttons.REGISTER_NOW} role={ButtonRole.primary} />
        </View>
    </View>
  </View>
);

export default ListItem;
