import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { SET_STATUS } from '@constants/screens';
import DisablePickleball from '@assets/images/disablePickleball';
import EnablePickleball from '@assets/images/enablePickleball';
import { Spacing } from '@constants/common';
import { Labels } from '@constants/labels';

interface TabHeaderPorps {
  selectedTitle?: string;
  tabHeaders?: string[];
  tabSelectedItem?: (selectedTitle: string) => void;
  screenName?: string;
  isDualButtonLayout?: boolean;
}

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
  isDualButtonLayout,
}: TabHeaderPorps) => {
  const renderTabItems = (item: string, index: any) => {
    const tabItemPress = (item: string) => {
      if (tabSelectedItem) {
        tabSelectedItem(item);
      }
    };
    console.log('item', item);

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
          isDualButtonLayout ? styles.tabView : null,
        ]}>
        {item === Labels.homeFeed.News ? (
          selectedTitle === Labels.homeFeed.News ? (
            <EnablePickleball width={Spacing.xxxxLarge3} />
          ) : (
            <DisablePickleball width={Spacing.xxxxLarge3} />
          )
        ) : (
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
              isDualButtonLayout ? styles.textStyle : null,
            ]}
            content={item}
          />
        )}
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
        horizontal={!isDualButtonLayout}
        numColumns={isDualButtonLayout ? 2 : 0}
        renderItem={({ item, index }) => renderTabItems(item, index)}
      />
    </View>
  );
};
export default TabHeader;
