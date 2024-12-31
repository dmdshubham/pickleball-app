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
  FOLLOWERS_TAB,
  FOLLOWING_TAB,
  GAMES_TAB,
  USER_PROFILE_FOLLOWER_LIST,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { styles } from './styles';
import FollowersList from '../FollowersList';
import FollowingList from '../FollowingList';
import GameList from '../GameList';
import { TabBarProps, UserTopTabProps } from './types';
import { useRef } from 'react';

const Tab = createMaterialTopTabNavigator();

const TabItem = ({ route, index, isFocused, onPress, label }: TabBarProps) => {
  const labelColor = isFocused ? Color.white : Color.aquaMarine1;
  return (
    <TouchableOpacity
      key={index}
      accessibilityRole={ChatType.BUTTON}
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={route.accessibilityLabel}
      testID={route.testID}
      onPress={onPress}
      style={[styles.topTabButton, isFocused && styles.topTabBottomBar]}>
      <Text
        content={String(label)}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge2}
        color={labelColor}
      />
    </TouchableOpacity>
  );
};

const MyTabBar = ({
  state,
  descriptors,
  navigation,
}: MaterialTopTabBarProps) => {
  const userProps = useUserTrackingProps();
  const scrollViewRef = useRef<ScrollView>(null);

  const handlePress = (route: any, index: number, isFocused: boolean) => {
    const event = navigation.emit({
      type: ChatType.TAB_PRESS,
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name);
    }
    amplitudeTrackEvent(amplitudeEvents.USER_PROFILE, userProps, {
      screenName: USER_PROFILE_FOLLOWER_LIST,
      route: route.name,
    });

    scrollViewRef.current?.scrollTo({
      x: index * Spacing.spacing100,
      animated: true,
    });
  };
  return (
    <View style={styles.tabWrapper}>
      <ScrollView
        horizontal
        ref={scrollViewRef}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;

          return (
            <TabItem
              key={index}
              route={route}
              index={index}
              isFocused={isFocused}
              onPress={() => handlePress(route, index, isFocused)}
              label={label}
            />
          );
        })}
      </ScrollView>
    </View>
  );
};

const UserTopTab = ({ initialTab, userId }: UserTopTabProps) => {
  return (
    <View style={globalStyles.flex1}>
      <Tab.Navigator
        backBehavior="none"
        initialRouteName={initialTab}
        screenOptions={{ tabBarScrollEnabled: true }}
        tabBar={props => <MyTabBar {...props} />}>
        <Tab.Screen
          name={GAMES_TAB}
          component={GameList}
          initialParams={{ userId }}
        />
        <Tab.Screen
          name={FOLLOWERS_TAB}
          component={FollowersList}
          initialParams={{ userId }}
        />
        <Tab.Screen
          name={FOLLOWING_TAB}
          component={FollowingList}
          initialParams={{ userId }}
        />
      </Tab.Navigator>
    </View>
  );
};

export default UserTopTab;
