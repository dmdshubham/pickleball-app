import { View, TouchableOpacity } from 'react-native';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { ChatType } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import {
  INVITE_CONTACTS_TAB,
  INVITE_FRIENDS_TAB,
  INVITE_GROUP_TAB,
  USER_PROFILE_FOLLOWER_LIST,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

import { TabBarProps, UserTopTabProps } from './types';
import InviteFriends from './Friends';
import InviteGroups from './Groups';
import InviteContacts from './Contacts';
import { styles } from './style';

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
  setIsSearchEnable,
  friendListInfo,
  gameId,
  setSelectedFriends,
  gameDayId,
  onScanQRCode,
  setSearchSelectedFriends,
}: UserTopTabProps) => {
  return (
    <View style={globalStyles.flex1}>
      <Tab.Navigator
        backBehavior="none"
        initialRouteName={initialTab}
        screenOptions={{ tabBarScrollEnabled: true }}
        tabBar={props => <MyTabBar {...props} />}>
        <Tab.Screen
          name={INVITE_CONTACTS_TAB}
          component={InviteContacts}
          initialParams={{ userId, gameId, gameDayId }}
        />
        <Tab.Screen
          name={INVITE_GROUP_TAB}
          component={InviteGroups}
          initialParams={{ userId, gameId, gameDayId }}
        />
        <Tab.Screen
          name={INVITE_FRIENDS_TAB}
          children={() => (
            <InviteFriends
              friendListInfo={friendListInfo}
              setIsSearchEnable={setIsSearchEnable}
              tabName={INVITE_FRIENDS_TAB}
              gameId={gameId}
              gameDayId={gameDayId}
              setSelectedFriends={setSelectedFriends}
              onScanQRCode={onScanQRCode}
              setSearchSelectedFriends={setSearchSelectedFriends}
            />
          )}
          initialParams={{ userId }}
        />
      </Tab.Navigator>
    </View>
  );
};

export default InviteTopTab;
