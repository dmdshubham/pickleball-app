import Text from '../Text';
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import globalStyles from '../../styles/globalStyles';
import { styles } from './style';
import { HomeHeaderPorps } from './types';
import PaddleHomeFeed from '@assets/images/paddleHomeFeed';
import PaddleHomefeedGrey from '@assets/images/paddleHomefeedGrey';

const HomeHeader = ({
  selectedTitle,
  tabHeaders,
  tabSelectedItem,
}: HomeHeaderPorps) => {

  const renderTabItems = (item: string, index: number) => {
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
          selectedTitle === item ? styles.selectedBlackBg : null,
        ]}>
        {item === 'Labels.homeFeed.Nearby' ? (
          <View style={styles.alignment}>
            {selectedTitle === 'Labels.homeFeed.Nearby' ? (
              <PaddleHomeFeed />
            ) : (
              <PaddleHomefeedGrey />
            )}
          </View>
        ) : (
          <View style={styles.alignment}>
            <Text
              style={[
                selectedTitle === item
                  ? [globalStyles.topTabText]
                  : [globalStyles.topDisableTabText],
              ]}
              content={item}
            />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={tabHeaders}
      showsHorizontalScrollIndicator={false}
      horizontal={true}
      scrollEnabled={false}
      numColumns={0}
      renderItem={({ item, index }) => renderTabItems(item, index)}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};
export default HomeHeader;
