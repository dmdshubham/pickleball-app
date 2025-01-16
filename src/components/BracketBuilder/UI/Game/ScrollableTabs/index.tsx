import { Length } from '@constants/common';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  LayoutChangeEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScrollableTabsProps, TabMeasurement } from '../type';
import { styles } from './style';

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
    if (measurementsArray[selectedIndex]) {
      Animated.spring(indicatorPosition, {
        toValue: measurementsArray[selectedIndex].x,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();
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

  return (
    <View>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {tabs.map((tab, index) => (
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
              style={[
                styles.tabText,
                tabTextStyle,
                selectedIndex === index && {
                  ...styles.activeTabText,
                  ...activeTabTextStyle,
                },
              ]}>
              {tab.label}
            </Text>
            {tab?.count && (
              <View style={styles.countContainer}>
                <Text
                  style={[
                    styles.countText,
                    selectedIndex === index && styles.activeCountText,
                  ]}>
                  {tab.count}
                </Text>
              </View>
            )}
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
