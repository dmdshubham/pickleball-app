import { View } from 'react-native';
import { styles } from './styles';
import { PinkHeartCicle, LocationWhite } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item }: ListItemProps) => (
  <View style={styles.listItemView}>
    <PinkHeartCicle />
    <View style={styles.headingTitleView}>
      <Text
        content={item.title}
        fontFamily={Fonts.workSansSemiBold}
        fontSize={FontSizes.fontMedium5}
      />
    </View>
  </View>
);

export default ListItem;
