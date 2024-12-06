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

const Tab = createMaterialTopTabNavigator();

const MyTabBar = ({
  state,
  descriptors,
  navigation,
}: MaterialTopTabBarProps) => {
  const userProps = useUserTrackingProps();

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
              screenName: USER_PROFILE_FOLLOWER_LIST,
              route: route.name,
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
              style={[styles.topTabButton, isFocused && styles.topTabBottomBar]}
              onLongPress={onLongPress}>
              <Text
                content={String(label)}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontLarge2}
                color={labelColor}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const UserTopTab = ({ initialTab, userId }) => {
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
