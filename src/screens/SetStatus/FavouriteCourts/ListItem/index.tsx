import { View } from 'react-native';
import { styles } from './styles';
import { PinkHeartCicle } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item }: ListItemProps) => (
  <View style={styles.listItemView}>
    <PinkHeartCicle />
    <Text
      content={item.title}
      fontFamily={Fonts.workSansSemiBold}
      fontSize={FontSizes.fontMedium5}
      style={styles.textStyle}
    />
  </View>
);

export default ListItem;
