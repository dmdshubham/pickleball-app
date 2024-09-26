import { View, TouchableOpacity } from 'react-native';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import Text from '@components/Text';
import { topTabStyles } from './styles';
import { Color, Fonts, FontSizes } from '@constants/common';
import { ChatType } from '@enums/ENUM';
import globalStyles from '@styles/globalStyles';
import { ChatScreensStack } from '../../../navigators/ChatScreensStack';
import {
  GROUP_CHAT,
  GAME_CHAT,
  PRIVATE_CHAT,
  DISCOVER_CHAT,
} from '@constants/screens';

const Tab = createMaterialTopTabNavigator();

const MyTabBar = ({
  state,
  descriptors,
  navigation,
}: MaterialTopTabBarProps) => {
  return (
    <View style={topTabStyles.tabWrapper}>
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
    </View>
  );
};

const GameChat = () => null;
const PrivateChat = () => null;
const DiscoverChat = () => null;

const ChatTopTabs = () => {
  return (
    <View style={globalStyles.flex1}>
      <Tab.Navigator tabBar={props => <MyTabBar {...props} />}>
        <Tab.Screen name={GROUP_CHAT} component={ChatScreensStack} />
        <Tab.Screen name={GAME_CHAT} component={GameChat} />
        <Tab.Screen name={PRIVATE_CHAT} component={PrivateChat} />
        <Tab.Screen name={DISCOVER_CHAT} component={DiscoverChat} />
      </Tab.Navigator>
    </View>
  );
};

export default ChatTopTabs;
