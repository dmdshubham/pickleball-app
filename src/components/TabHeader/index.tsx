import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import TextWrapper from '../TextWrapper';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { Labels } from '@constants/labels';

interface TabHeaderPorps {
  selectedTitle?: string;
  tabHeaders?: [];
  tabSelectedItem?: (selectedTitle: string) => void;
  screenName?: string;
}

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
}: TabHeaderPorps) => {
  const renderTabItems = (item: string, index: any) => {
    const tabItemPress = (item: string) => {
      if (tabSelectedItem) {
        tabSelectedItem(item);
      }
    };
    return (
      <TouchableOpacity
        onPress={() => tabItemPress(item)}
        style={[
          styles.topTabItemStyle,
          screenName === Labels.setStatus.setStatus
            ? selectedTitle === item
              ? styles.selectedPurpleBg
              : styles.selectedBlackBg
            : null,
        ]}>
        <Text
          style={[
            selectedTitle === item
              ? globalStyles.topTabText
              : globalStyles.topDisableTabText,
            screenName === Labels.setStatus.setStatus
              ? selectedTitle === item
                ? styles.topTabText
                : styles.topDisableTabText
              : null,
          ]}
          content={item}
        />
        {screenName !== Labels.setStatus.setStatus ? (
          <View
            style={[
              { height: selectedTitle === item ? 3 : 0 },
              styles.titleViewStyle,
            ]}></View>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <FlatList
        data={tabHeaders}
        horizontal
        renderItem={({ item, index }) =>
          renderTabItems(item, index)
        }></FlatList>
    </View>
  );
};
export default TabHeader;
