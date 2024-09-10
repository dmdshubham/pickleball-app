import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item }: ListItemProps) => (
  <View style={styles.listItemView}>
    <View>{item.icon}</View>
    <View style={styles.columnView}>
      <Text
        content={item.title}
        style={styles.title}
      />
      <Text
        content={item.desc}
        style={styles.desc}
      />
    </View>
  </View>
);

export default ListItem;
