import React, { Fragment, useCallback, useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  View,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import {
  HOME_FEED,
  GAME_FEED,
  CENTER_FEED,
  BRACKET_PICKUP_PICKLEBALL,
  LOGIN_WELCOME,
  SCHEDULE,
} from '@constants/screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CenterActionButtons from '@screens/CenterActionButtons';
import CustomBottomSheet from '@components/CustomBottomSheet';
import ChatFeed from '@screens/Chats';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import SignUpModal from '@components/SignUpModal';
import { unAuthUser } from '@redux/reducers/authRoles';
import { replace } from '@utils/navUtils';
import { BottomTabBarIconProps } from './../types/common';
import { Color, Height } from '../constants/common';
import { styles } from './TabNavigatorStyle';
import ExploreFeedNavigator from './ExploreFeedNavigator';
import {
  TabFirstIcon,
  TabSecondIcon,
  TabFourthIcon,
  TabFifthIcon,
  TabThirdIconWhite,
} from '../assets/images';
import HomeStackNavigator from './HomeStackNavigator';
import { isiOS } from '@constants/platform';
import { KeyboardShowEnum } from '@enums/ENUM';
import BracketsNavigator from './BracketsNavigator';
import ComingSoonModal from '@components/ComingSoonModal';
import MyScheduleScreen from '@screens/MySchedule';

const Tab = createBottomTabNavigator();
const TabNavigator = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const [showBottonSheet, setShowBottomSheet] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [rotation, setRotation] = useState(new Animated.Value(0));
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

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

  const rotateIcon = () => {
    Animated.timing(rotation, {
      toValue: 1,
      duration: 200,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setRotation(new Animated.Value(0));
    });
  };
  const hideCenterActionButtons = () => {
    setShowBottomSheet(false);
  };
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

  const TabBarIcon = ({ focused, TabIcon }: BottomTabBarIconProps) => (
    <View style={styles.tabIconContainer}>
      <TabIcon
        color={focused ? Color.arcticLime : Color.white}
        style={styles.bottomTabIcon}
      />
    </View>
  );

  const CenterFeedIcon = ({ focused, TabIcon }: BottomTabBarIconProps) => (
    <View
      style={[
        focused && styles.centerTabStyle,
        isKeyboardVisible && styles.displayNone,
      ]}>
      <View style={styles.dotViewStyle}>
        <TabIcon
          color={focused ? Color.tabBlack : Color.white}
          style={[
            styles.centerTab,
            focused ? styles.selectedIconPosition : styles.iconPosition,
          ]}
        />
      </View>
    </View>
  );

  const _handleSignUp = useCallback(() => {
    setShowSignUpModal(false);
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  }, []);

  return (
    <>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveBackgroundColor: Color.transparent,
          tabBarStyle: styles.mainTabbarStyle,
          tabBarHideOnKeyboard: true,
        })}>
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
              rotateIcon();
              setShowBottomSheet(prev => !prev);
            },
          })}
        />
        <Tab.Screen
          // name={SCHEDULE}
          // component={MyScheduleScreen}
          name={'Hidden'} //TODO: once screen availble need to replace it
          component={() => null}
          options={{
            // tabBarButton: _handleTabBarButton,
            tabBarButton: props => (
              <TouchableOpacity
                {...props}
                onPress={() => setShowComingSoonModal(true)}
              />
            ),
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabFourthIcon} />
            ),
            tabBarLabel: '',
          }}
        />

        <Tab.Screen
          name={BRACKET_PICKUP_PICKLEBALL}
          component={BracketsNavigator}
          options={{
            tabBarButton: _handleTabBarButton,
            tabBarIcon: ({ focused }) => (
              <CenterFeedIcon focused={focused} TabIcon={TabFifthIcon} />
            ),
            tabBarLabel: '',
            unmountOnBlur: true,
          }}
          listeners={({ navigation }) => ({
            tabPress: e => {
              e.preventDefault();
              navigation.navigate(BRACKET_PICKUP_PICKLEBALL, {
                screen: BRACKET_PICKUP_PICKLEBALL,
              });
            },
          })}
        />
      </Tab.Navigator>
      <CustomBottomSheet
        showBlurBackground
        visible={showBottonSheet}
        closeActionSheet
        onClose={hideCenterActionButtons}>
        <View style={{ bottom: Height.height100 }}>
          <CenterActionButtons
            hideCenterActionButtons={hideCenterActionButtons}
            showSignupModal={() => setShowSignUpModal(true)}
          />
        </View>
      </CustomBottomSheet>
      {showSignUpModal ? (
        <SignUpModal
          handleClose={() => setShowSignUpModal(false)}
          handleSignUp={_handleSignUp}
        />
      ) : null}
      <ComingSoonModal
        visible={showComingSoonModal}
        onRequestClose={() => setShowComingSoonModal(false)}
      />
    </>
  );
};

export default TabNavigator;
