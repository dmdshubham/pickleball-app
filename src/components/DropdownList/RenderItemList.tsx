import { TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';

interface RenderItemListProps {
  item: string;
  handleSelect: (item: string) => void;
}

const RenderItemList = ({ item, handleSelect }: RenderItemListProps) => {
  return (
    <TouchableOpacity
      style={styles.itemStyle}
      onPress={() => handleSelect(item)}>
      <Text content={item} style={styles.dropdownItem} />
    </TouchableOpacity>
  );
};
export default RenderItemList;
