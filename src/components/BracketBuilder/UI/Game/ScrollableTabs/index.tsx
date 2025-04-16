import { Fonts, FontSizes, Length, Spacing } from '@constants/common';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  LayoutChangeEvent,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScrollableTabsProps, TabMeasurement } from '../type';
import { styles } from './style';
import Text from '@components/Text';
import { ScrollableTabsEnum } from '@enums/ENUM';

const { width } = Dimensions.get('window');

const ScrollableTabs: React.FC<ScrollableTabsProps> = ({
  tabs,
  activeTab = 0,
  onTabChange,
  tabStyle,
  activeTabStyle,
  tabTextStyle,
  activeTabTextStyle,
  indicatorStyle,
  isPrivateGame,
}) => {
  const [measurementsArray, setMeasurementsArray] = useState<TabMeasurement[]>(
    [],
  );
  const scrollViewRef = useRef<ScrollView | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(activeTab);

  const indicatorPosition = useRef(new Animated.Value(0)).current;

  const measureTab = (event: LayoutChangeEvent, index: number): void => {
    const { width: tabWidth, x } = event.nativeEvent.layout;
    const newMeasurementsArray = [...measurementsArray];
    newMeasurementsArray[index] = { width: tabWidth, x };
    setMeasurementsArray(newMeasurementsArray);
  };

  useEffect(() => {
    setSelectedIndex(activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (measurementsArray[selectedIndex]) {
      Animated.spring(indicatorPosition, {
        toValue: measurementsArray[selectedIndex].x,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();
    }

    if (scrollViewRef.current && measurementsArray[activeTab]) {
      const tabPosition = measurementsArray[activeTab].x;
      const tabWidth = measurementsArray[activeTab].width;

      scrollViewRef.current.scrollTo({
        x: tabPosition - (width - tabWidth) / 2,
        animated: true,
      });
    }
  }, [selectedIndex, measurementsArray]);

  const handleTabPress = (index: number): void => {
    setSelectedIndex(index);
    if (onTabChange) {
      onTabChange(index);
    }

    if (scrollViewRef.current && measurementsArray[index]) {
      const tabPosition = measurementsArray[index].x;
      const tabWidth = measurementsArray[index].width;

      scrollViewRef.current.scrollTo({
        x: tabPosition - (width - tabWidth) / 2,
        animated: true,
      });
    }
  };
  const tabsArray = Object.values(tabs);

  const filterTabs = isPrivateGame
    ? tabsArray
    : tabsArray.filter(
        tab =>
          tab.label !== ScrollableTabsEnum.NOT_PLAYING &&
          tab.label !== ScrollableTabsEnum.NO_REPLY,
      );

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {filterTabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onLayout={event => measureTab(event, index)}
            onPress={() => handleTabPress(index)}
            style={[
              styles.tab,
              tabStyle,
              selectedIndex === index && {
                ...styles.activeTab,
                ...activeTabStyle,
              },
            ]}>
            <Text
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              content={tab.label}
              style={[
                styles.tabText,
                tabTextStyle,
                selectedIndex === index && {
                  ...styles.activeTabText,
                  ...activeTabTextStyle,
                },
              ]}
            />
            <View style={styles.countContainer}>
              <Text
                content={String(tab.count)}
                style={[
                  styles.countText,
                  selectedIndex === index && styles.activeCountText,
                ]}
              />
            </View>
          </TouchableOpacity>
        ))}
        <Animated.View
          style={[
            styles.indicator,
            indicatorStyle,
            {
              transform: [{ translateX: indicatorPosition }],
              width: measurementsArray[selectedIndex]?.width || Length.length0,
            },
          ]}
        />
      </ScrollView>
    </View>
  );
};

export default ScrollableTabs;
