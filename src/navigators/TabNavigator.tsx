import React from 'react';
import { Animated, TouchableOpacity } from 'react-native';
import {
  HOME_FEED,
  GAME_FEED,
  BRACKET_PICKUP_PICKLEBALL,
  SCHEDULE,
} from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import SignUpModal from '@components/SignUpModal';
import { Color, IconSize, Position, Width } from '../constants/common';
import { styles } from './TabNavigatorStyle';
import ExploreFeedNavigator from './ExploreFeedNavigator';
import {
  TabFirstIcon,
  TabSecondIcon,
  TabFourthIcon,
  TabThirdIconWhite,
  TabFifthIconNew,
  CrossIcon,
} from '../assets/images';
import HomeStackNavigator from './HomeStackNavigator';
import BracketsNavigator from './BracketsNavigator';
import MyScheduleScreen from '@screens/MySchedule';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';
import {
  setShowActionSheet,
  setShowSignupModal,
} from '@redux/reducers/bottomTabActionSlice';

interface RenderIconTypeProps {
  routeName: string;
  selectedTab: string;
}
interface RenderTabbarTypeProps {
  routeName: string;
  selectedTab: string;
  navigate: (val: string) => void;
}
const TabNavigator = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const { showActionSheet, showSignupModal } = useSelector(
    (state: RootState) => state.reducer?.bottomTabActions,
  );

  const hideCenterActionButtons = () => {
    dispatch(setShowActionSheet(false));
  };

  const RenderIcon = ({ routeName, selectedTab }: RenderIconTypeProps) => {
    let Icon: any;
    switch (routeName) {
      case HOME_FEED:
        Icon = TabFirstIcon;
        break;
      case GAME_FEED:
        Icon = TabSecondIcon;
        break;
      case SCHEDULE:
        Icon = TabFourthIcon;
        break;
      case BRACKET_PICKUP_PICKLEBALL:
        Icon = TabFifthIconNew;
        break;
    }

    return (
      <Icon
        color={routeName === selectedTab ? Color.arcticLime : Color.white}
        style={styles.centerTab}
      />
    );
  };

  const renderTabBar = ({
    routeName,
    selectedTab,
    navigate,
  }: RenderTabbarTypeProps) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (routeName === SCHEDULE && !userData) {
            dispatch(setShowSignupModal(true));
          } else {
            navigate(routeName);
            hideCenterActionButtons();
          }
        }}
        style={styles.renderTabBarStyle}>
        <RenderIcon routeName={routeName} selectedTab={selectedTab} />
      </TouchableOpacity>
    );
  };

  return (
    <>
      <CurvedBottomBar.Navigator
        type="DOWN"
        shadowStyle={styles.shadowStyle}
        bgColor={Color.tabBlack}
        initialRouteName={HOME_FEED}
        screenOptions={{
          headerShown: false,
        }}
        tabBar={renderTabBar}
        renderCircle={() => (
          <Animated.View style={styles.centerTabIcon}>
            <TouchableOpacity
              style={styles.renderCircleStyle}
              onPress={() => dispatch(setShowActionSheet(!showActionSheet))}>
              {showActionSheet ? (
                <CrossIcon
                  height={IconSize.xlarge1}
                  width={IconSize.xlarge1}
                  color={Color.black}
                  strokeWidth={Width.width3}
                />
              ) : (
                <TabThirdIconWhite color={Color.black} />
              )}
            </TouchableOpacity>
          </Animated.View>
        )}>
        <CurvedBottomBar.Screen
          name={HOME_FEED}
          component={HomeStackNavigator}
          position={Position.left}
        />
        <CurvedBottomBar.Screen
          name={GAME_FEED}
          component={ExploreFeedNavigator}
          position={Position.left}
        />
        <CurvedBottomBar.Screen
          name={SCHEDULE}
          position={Position.right}
          component={MyScheduleScreen}
        />
        <CurvedBottomBar.Screen
          name={BRACKET_PICKUP_PICKLEBALL}
          position={Position.right}
          component={BracketsNavigator}
        />
      </CurvedBottomBar.Navigator>
      {showSignupModal ? (
        <SignUpModal handleClose={() => dispatch(setShowSignupModal(false))} />
      ) : null}
    </>
  );
};

export default TabNavigator;
