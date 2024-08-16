import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types';

const ListItem = ({ item }: ListItemProps) => (
  <TouchableOpacity style={styles.listItemMainView}>
    <Text
      content={item.name}
      fontFamily={Fonts.workSansMedium}
      fontSize={FontSizes.fontLarge2}
    />
    <View style={styles.checkboxView} />
  </TouchableOpacity>
);

export default ListItem;
