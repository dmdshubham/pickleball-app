import { TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';

interface RenderItemListProps {
  item: string;
  handleSelect: (item: string) => void;
  objectKey?: string;
}

const RenderItemList = ({
  item,
  handleSelect,
  objectKey,
}: RenderItemListProps) => {
  return (
    <TouchableOpacity
      style={styles.itemStyle}
      onPress={() => handleSelect(item)}>
      <Text
        content={objectKey ? item[`${objectKey}`] : item}
        style={styles.dropdownItem}
      />
    </TouchableOpacity>
  );
};
export default RenderItemList;
