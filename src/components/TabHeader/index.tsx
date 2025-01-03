import Text from '../Text';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { ADD_NEW_COURT, SET_STATUS } from '@constants/screens';
import DisablePickleball from '@assets/images/disablePickleball';
import EnablePickleball from '@assets/images/enablePickleball';
import { FontSizes, Spacing } from '@constants/common';
import { Labels } from '@constants/labels';
import { TabHeaderPorps } from './types';

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
  isDualButtonLayout,
  fromSetStatus,
  style,
}: TabHeaderPorps) => {
  const renderTabItems = (item: string) => {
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
          screenName === SET_STATUS || screenName === ADD_NEW_COURT
            ? selectedTitle === item
              ? styles.selectedPurpleBg
              : styles.selectedBlackBg
            : null,
          isDualButtonLayout ? styles.tabView : null,
          fromSetStatus ? styles.justifyCenter : null,
        ]}>
        {item === 'Labels.homeFeed.News' ? (
          selectedTitle === 'Labels.homeFeed.News' ? (
            <EnablePickleball width={Spacing.xxxxLarge3} />
          ) : (
            <DisablePickleball width={Spacing.xxxxLarge3} />
          )
        ) : (
          <Text
            style={[
              selectedTitle === item
                ? [globalStyles.topTabText, style]
                : [globalStyles.topDisableTabText, style],
              screenName === SET_STATUS || screenName === ADD_NEW_COURT
                ? selectedTitle === item
                  ? styles.topTabText
                  : styles.topDisableTabText
                : null,
              isDualButtonLayout ? styles.textStyle : null,
              screenName === ADD_NEW_COURT ? styles.newCourtButtonText : null,
            ]}
            content={item}
          />
        )}
        {screenName !== SET_STATUS && screenName !== ADD_NEW_COURT ? (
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
    <FlatList
      data={tabHeaders}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      horizontal={!isDualButtonLayout}
      numColumns={isDualButtonLayout ? 2 : 0}
      renderItem={({ item, index }) => renderTabItems(item, index)}
    />
  );
};
export default TabHeader;
