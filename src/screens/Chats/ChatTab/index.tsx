import React, { useRef } from 'react';
import { View, TouchableOpacity, ScrollView } from 'react-native';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { ChatType } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import {
  GROUP_CHAT,
  GAME_CHAT,
  PRIVATE_CHAT,
  DISCOVER_CHAT,
  MESSAGE_FEED,
  COURT_CHAT,
} from '@constants/screens';
import GroupChannelList from '../GroupChannelList';
import DiscoverChannelList from '../DiscoverChannelList';
import PrivateChannelList from '../PrivateChannelList';
import GameChannelList from '../GameChannelList';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { topTabStyles } from './styles';
import CourtChannelList from '../CourtChannelList';

const Tab = createMaterialTopTabNavigator();

const MyTabBar = ({
  state,
  descriptors,
  navigation,
}: MaterialTopTabBarProps) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const userProps = useUserTrackingProps();

  return (
    <View style={topTabStyles.tabWrapper}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={topTabStyles.scrollContent}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: ChatType.TAB_PRESS,
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
            amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
              screenName: MESSAGE_FEED,
              route: route.name,
            });
            scrollViewRef.current?.scrollTo({
              x: index * Spacing.spacing100,
              animated: true,
            });
          };

          const onLongPress = () => {
            navigation.emit({
              type: ChatType.TAB_LONG_PRESS,
              target: route.key,
            });
          };

          const labelColor = isFocused ? Color.white : Color.aquaMarine1;
          return (
            <TouchableOpacity
              key={index}
              accessibilityRole={ChatType.BUTTON}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={[
                topTabStyles.topTabButton,
                isFocused && topTabStyles.topTabBottomBar,
              ]}
              onLongPress={onLongPress}>
              <Text
                content={String(label)}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium3}
                color={labelColor}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const ChatTopTabs = () => {
  return (
    <View style={globalStyles.flex1}>
      <Tab.Navigator
        screenOptions={{ tabBarScrollEnabled: true }}
        tabBar={props => <MyTabBar {...props} />}>
        <Tab.Screen name={GROUP_CHAT} component={GroupChannelList} />
        <Tab.Screen name={GAME_CHAT} component={GameChannelList} />
        <Tab.Screen name={COURT_CHAT} component={CourtChannelList} />
        <Tab.Screen name={PRIVATE_CHAT} component={PrivateChannelList} />
        <Tab.Screen name={DISCOVER_CHAT} component={DiscoverChannelList} />
      </Tab.Navigator>
    </View>
  );
};

export default ChatTopTabs;
