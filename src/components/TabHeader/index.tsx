import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { SET_STATUS } from '@constants/screens';

interface TabHeaderPorps {
  selectedTitle?: string;
  tabHeaders?: [];
  tabSelectedItem?: (selectedTitle: string) => void;
  screenName?: string;
  isTwoButtonRender?: boolean;
}

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
  isTwoButtonRender,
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
          screenName === SET_STATUS
            ? selectedTitle === item
              ? styles.selectedPurpleBg
              : styles.selectedBlackBg
            : null,
          isTwoButtonRender ? styles.tabView : null,
        ]}>
        <Text
          style={[
            selectedTitle === item
              ? globalStyles.topTabText
              : globalStyles.topDisableTabText,
            screenName === SET_STATUS
              ? selectedTitle === item
                ? styles.topTabText
                : styles.topDisableTabText
              : null,
            isTwoButtonRender ? styles.textStyle : null,
          ]}
          content={item}
        />
        {screenName !== SET_STATUS ? (
          <View
            style={[
              { height: selectedTitle === item ? 3 : 0 },
              styles.titleViewStyle,
            ]}
          />
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <FlatList
        data={tabHeaders}
        horizontal={!isTwoButtonRender}
        numColumns={isTwoButtonRender ? 2 : 0}
        renderItem={({ item, index }) => renderTabItems(item, index)}
      />
    </View>
  );
};
export default TabHeader;
