import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item }: ListItemProps) => (
  <View style={styles.listItemView}>
    <Text
      content={item.name}
      fontFamily={Fonts.workSansSemiBold}
      fontSize={FontSizes.fontMedium1}
      style={styles.textStyle}
    />
  </View>
);

export default ListItem;
