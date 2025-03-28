import Text from '../Text';
import React, { useRef } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { ADD_NEW_COURT, SET_STATUS } from '@constants/screens';
import DisablePickleball from '@assets/images/disablePickleball';
import EnablePickleball from '@assets/images/enablePickleball';
import { Color, Spacing } from '@constants/common';
import { TabHeaderPorps } from './types';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { getUserStatusColor } from '@utils/commonUtils';

const TabHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
  screenName,
  isDualButtonLayout,
  fromSetStatus,
  style,
  containerStyle,
}: TabHeaderPorps) => {
  const flatListRef = useRef<FlatList>(null);

  const renderTabItems = (item: string, index: number) => {
    const tabItemPress = (item: string) => {
      if (tabSelectedItem) {
        tabSelectedItem(item);
      }
      flatListRef.current?.scrollToIndex({ animated: true, index });
    };

    const getIcon = (item: string) => {
      if (item === 'Labels.setStatus.Resting') {
        return (
          <View style={styles.marginTop7}>
            <Resting />
          </View>
        );
      } else if (item === 'Labels.setStatus.LookingToPlay') {
        return <LookingToPlay />;
      } else if (item === 'Labels.setStatus.OnTheCourts') {
        return <OnTheCourt />;
      }
    };
    return (
      <TouchableOpacity
        onPress={() => tabItemPress(item)}
        style={[
          styles.topTabItemStyle,
          screenName === SET_STATUS || screenName === ADD_NEW_COURT
            ? selectedTitle === item
              ? [
                  styles.selectedPurpleBg,
                  { backgroundColor: getUserStatusColor(item) },
                ]
              : [
                  styles.selectedBlackBg,
                  { borderColor: getUserStatusColor(item) },
                ]
            : null,
          isDualButtonLayout ? styles.tabView : null,
          fromSetStatus ? styles.justifyCenter : null,
          containerStyle,
        ]}>
        {item === 'Labels.homeFeed.Nearby' ? (
          <View style={styles.paddleContainer}>
            {selectedTitle === 'Labels.homeFeed.Nearby' ? (
              <EnablePickleball width={Spacing.xxxxLarge3} />
            ) : (
              <DisablePickleball width={Spacing.xxxxLarge3} />
            )}
          </View>
        ) : (
          <View style={styles.alignment}>
            <View style={styles.marginRight5}>{getIcon(item)}</View>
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
                selectedTitle === item &&
                (selectedTitle === 'Labels.setStatus.LookingToPlay' ||
                  selectedTitle === 'Labels.setStatus.OnTheCourts')
                  ? { color: Color.black }
                  : null,
              ]}
              content={item}
            />
          </View>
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
      ref={flatListRef}
      data={tabHeaders}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      horizontal={!isDualButtonLayout}
      numColumns={isDualButtonLayout ? 2 : 0}
      renderItem={({ item, index }) => renderTabItems(item, index)}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};
export default TabHeader;
