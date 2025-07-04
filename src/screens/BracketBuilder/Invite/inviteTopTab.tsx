import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import {
  INVITE_FRIENDS_TAB,
  INVITE_GROUP_TAB,
  INVITE_PLAYERS_TAB,
  USER_PROFILE_FOLLOWER_LIST,
} from '@constants/screens';
import { ChatType } from '@enums/ENUM';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';

import InviteFriends from './Friends';
import InviteGroups from './Groups';
import InvitePlayers from './Players';
import { createStyles } from './style';
import { TabBarProps, UserTopTabProps } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const Tab = createMaterialTopTabNavigator();

const TabItem = ({ route, index, isFocused, onPress, label }: TabBarProps) => {
  const labelColor = isFocused ? Color.white : Color.aquaMarine1;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity
      key={index}
      accessibilityRole={ChatType.BUTTON}
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={route.accessibilityLabel}
      testID={route.testID}
      onPress={onPress}
      style={[
        styles.topTabButton,
        isFocused ? styles.topTabBottomBar : styles.commonTopTabBottomBar,
      ]}>
      <Text
        content={String(label)}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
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
  const { theme } = useTheme();
  const styles = createStyles(theme);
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
  };
  return (
    <View style={styles.tabWrapper}>
      <View style={styles.scrollContent}>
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
      </View>
    </View>
  );
};

const InviteTopTab = ({
  initialTab,
  userId,
  gameId,
  gameDayId,
}: UserTopTabProps) => {
  return (
    <View style={[globalStyles.flex1, globalStyles.backgroundColorJetBlack]}>
      <Tab.Navigator
        backBehavior="none"
        initialRouteName={initialTab}
        screenOptions={{
          tabBarScrollEnabled: true,
          animationEnabled: false,
          lazy: true,
        }}
        tabBar={props => <MyTabBar {...props} />}>
        <Tab.Screen
          name={INVITE_FRIENDS_TAB}
          component={InviteFriends}
          initialParams={{ userId, gameId, gameDayId }}
        />
        <Tab.Screen
          name={INVITE_GROUP_TAB}
          component={InviteGroups}
          initialParams={{ userId, gameId, gameDayId }}
        />
        <Tab.Screen
          name={INVITE_PLAYERS_TAB}
          initialParams={{ userId, gameId, gameDayId }}
          component={InvitePlayers}
          // children={() => (
          //   <InvitePlayers gameId={gameId} gameDayId={gameDayId} />
          // )}
        />
      </Tab.Navigator>
    </View>
  );
};

export default InviteTopTab;
