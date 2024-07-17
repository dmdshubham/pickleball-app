import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import TextWrapper from '../TextWrapper';
import globalStyles from '../../styles/globalStyles';
import { Color} from '../../constants/common';

interface TabHeaderPorps {
  heading?: string,
  selectedTitle?: string,
  tabHeaders?: [],
  tabSelectedItem?: (selectedTitle: string) => void;
}

const TabHeader = ({ heading, selectedTitle, tabHeaders, tabSelectedItem }: TabHeaderPorps) => {
  const renderTabItems = (item: string, index: any) => {
    const tabItemPress = (item: string) => {
      if (tabSelectedItem) { tabSelectedItem(item); }
    };
    return (
      <TouchableOpacity onPress={() => tabItemPress(item)} style={{ marginRight: 24 }}>
        <Text
          style={[selectedTitle === item ? globalStyles.topTabText : globalStyles.topDisableTabText]}
          content={item} />
        <View style={{ height: selectedTitle === item ? 3 : 0, backgroundColor: Color.white, marginTop: 10 }}></View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <TextWrapper>
        <Text
          style={[{ marginTop: 24 }, globalStyles.primaryText]}
          content={heading} />

      </TextWrapper>
      <FlatList data={tabHeaders}
        horizontal
        renderItem={({ item, index }) => renderTabItems(item, index)}>
      </FlatList>
    </View>

  );
};
export default TabHeader;

