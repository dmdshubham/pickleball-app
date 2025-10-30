import React, { ReactNode, useEffect, useState } from 'react';
import {
  Keyboard,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  HOME_FEED,
  GAME_FEED,
  BRACKET_PICKUP_PICKLEBALL,
  SCHEDULE,
  CENTER_FEED,
  EXPLORE_NEARBY,
  EXPLORE_FEED,
  MY_GAMES,
} from '@constants/screens';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import SignUpModal from '@components/SignUpModal';
import { Color, CountInt } from '../constants/common';
import { createStyles } from './TabNavigatorStyle';
import ExploreFeedNavigator from './ExploreFeedNavigator';
import {
  TabFirstIcon,
  TabSecondIcon,
  TabFourthIcon,
  TabThirdIconWhite,
  TabFifthIconNew,
} from '../assets/images';
import HomeStackNavigator from './HomeStackNavigator';
import MyScheduleScreen from '@screens/MySchedule';
import { useTheme } from '@styles/theme/ThemeProvider';
import ExploreNavigator from './ExploreNavigator';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import CenterActionButtons from '@screens/CenterActionButtons';
import { KeyboardShowEnum } from '@enums/ENUM';
import { isiOS } from '@constants/platform';
import { BottomTabBarIconProps } from '../types/common';
import CustomBottomSheet from '@components/CustomBottomSheet';
import DeviceInfo from 'react-native-device-info';
import useLocationPermission from '@hooks/useLocationPermission';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { useSafePadding } from '@hooks/useSafePadding';
import TabBarSvgItem from './TabBarSvgItem';
import { CommonActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const insets = useSafeAreaInsets();
  const bottomInset = isiOS ? CountInt.count15 : insets.bottom;
  const { updateLocationPermission } = useLocationPermission();
  const { hasButtonNavigation } = useSafePadding();
  const [isKeyboardVisible, setKeyboardVisible] = useState<boolean>(false);
  const [showBottomSheet, setShowBottomSheet] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener(
      isiOS
        ? KeyboardShowEnum.KEYBOARD_WILL_SHOW
        : KeyboardShowEnum.KEYBOARD_DID_SHOW,
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardWillHideListener = Keyboard.addListener(
      isiOS
        ? KeyboardShowEnum.KEYBOARD_WILL_HIDE
        : KeyboardShowEnum.KEYBOARD_DID_HIDE,
      () => {
        setKeyboardVisible(false);
      },
    );
    return () => {
      keyboardWillShowListener.remove();
      keyboardWillHideListener.remove();
    };
  }, []);

  useEffect(() => {
    const checkLocationPermission = async () => {
      const gpsEnabled = await DeviceInfo.isLocationEnabled();

      if (!gpsEnabled) {
        updateLocationPermission(false);
        return;
      }
      const permission = Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      });

      const result = await check(permission);

      if (result === RESULTS.GRANTED) {
        updateLocationPermission(true);
      } else if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
        updateLocationPermission(false);
      } else {
        updateLocationPermission(false);
      }
    };
    checkLocationPermission();
  }, []);

  const hideCenterActionButtons = () => {
    setShowBottomSheet(false);
  };

  const CenterFeedIcon = ({ focused, TabIcon }: BottomTabBarIconProps) => (
    <View
      style={[
        focused && styles.selectedTabColor,
        styles.centerTabStyle,
        isKeyboardVisible && styles.displayNone,
      ]}>
      <View style={styles.dotViewStyle}>
        <TabIcon
          color={focused ? theme.colors.background : theme.colors.tabIconColor}
          style={[
            styles.centerTab,
            focused ? styles.selectedIconPosition : styles.iconPosition,
          ]}
        />
      </View>
    </View>
  );

  const _handleTabBarButton = (props: any) => (
    <TouchableOpacity
      {...props}
      onPress={() => {
        if (!userData) {
          setShowSignUpModal(true);
        } else {
          props.onPress();
        }
      }}
    />
  );

  const { theme } = useTheme();
  const styles = createStyles(theme, bottomInset);

  const MyTabBarSvg = ({
    state,
    descriptors,
    navigation,
  }: BottomTabBarProps) => {
    return (
      <View style={styles.navigationBarColor}>
        <SafeAreaView />
        <View style={styles.mainTabbarStyle}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label = (
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                  ? options.title
                  : route.name
            ) as ReactNode;

            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              const tabTopScreens: Record<string, string> = {
                HomeFeed: HOME_FEED,
                Game: EXPLORE_FEED,
                Pickup_Pickleball: EXPLORE_NEARBY,
              };
              if (isFocused && route.name !== SCHEDULE) {
                const topScreenName = tabTopScreens[route.name];
                if (topScreenName) {
                  navigation.navigate(route.name, { screen: topScreenName });
                }
              }
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
              if (!event.defaultPrevented && route.name !== SCHEDULE) {
                const topScreenName = tabTopScreens[route.name];
                if (topScreenName) {
                  if (topScreenName === EXPLORE_NEARBY) {
                    navigation.navigate(route.name, { screen: MY_GAMES });
                  } else {
                    navigation.navigate(route.name, { screen: topScreenName });
                  }
                } else {
                  navigation.navigate(route.name, route.params);
                }
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <TabBarSvgItem
                onLongPress={onLongPress}
                onPress={onPress}
                index={index}
                currentIndex={state.index}
                key={route.key}
                icon={options.tabBarIcon}
                label={label}
              />
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <>
      <Tab.Navigator
        initialRouteName={HOME_FEED}
        screenOptions={() => ({
          tabBarHideOnKeyboard: true,
          headerShown: false,
        })}
        tabBar={MyTabBarSvg}>
        <Tab.Screen
          name={HOME_FEED}
          component={HomeStackNavigator}
          options={{
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabFirstIcon} />
            ),
            tabBarLabel: '',
          }}
        />
        <Tab.Screen
          name={GAME_FEED}
          component={ExploreFeedNavigator}
          options={{
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabSecondIcon} />
            ),
            tabBarLabel: '',
            tabBarLabelStyle: {
              backgroundColor: Color.transparent,
            },
          }}
        />
        <Tab.Screen
          name={CENTER_FEED}
          component={CenterActionButtons}
          options={{
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabThirdIconWhite} />
            ),
            tabBarLabel: '',
          }}
          listeners={() => ({
            tabPress: event => {
              event.preventDefault();
              setShowBottomSheet(prev => !prev);
            },
          })}
        />
        <Tab.Screen
          name={SCHEDULE}
          component={MyScheduleScreen}
          options={{
            tabBarButton: _handleTabBarButton,
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabFourthIcon} />
            ),
            tabBarLabel: '',
          }}
        />
        <Tab.Screen
          name={BRACKET_PICKUP_PICKLEBALL}
          component={ExploreNavigator}
          options={{
            tabBarButton: _handleTabBarButton,
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabFifthIconNew} />
            ),
            tabBarLabel: '',
            unmountOnBlur: true,
          }}
        />
      </Tab.Navigator>
      <CustomBottomSheet
        showWhiteBg={true}
        visible={showBottomSheet}
        closeActionSheet
        containerStyle={styles.modalContainer}
        blurBackgroundColor={Color.white}
        onClose={hideCenterActionButtons}>
        <CenterActionButtons
          hideCenterActionButtons={hideCenterActionButtons}
          showSignupModal={() => setShowSignUpModal(true)}
          onPressClose={() => setShowBottomSheet(false)}
        />
      </CustomBottomSheet>
      {showSignUpModal ? (
        <SignUpModal handleClose={() => setShowSignUpModal(false)} />
      ) : null}
    </>
  );
};

export default TabNavigator;
