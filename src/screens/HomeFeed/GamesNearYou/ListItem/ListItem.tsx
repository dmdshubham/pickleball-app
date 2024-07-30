import { View } from 'react-native';
import { styles } from './styles';
import { RightArrow, LocationWhite } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item } : ListItemProps) => (
    <View style={styles.listItemView}>
        <LocationWhite />
        <View style={styles.headingTitleView}>
            <Text
                content={item.title}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontMedium5}
            />
            <Text
                content={item.gamesCount + " . " + item.openPlayCount + " . " + item.distance}
                fontFamily={Fonts.sfProSemibold}
                fontSize={FontSizes.fontSmall2}
                style={styles.countStyle}
            />
        </View>
        <View style={styles.closeImgStyle}>
            <RightArrow />
        </View>
    </View>
);

export default ListItem;
