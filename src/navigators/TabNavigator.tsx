import React, { useState } from 'react';
import {  Animated, Easing, View } from 'react-native';
import HomeFeed from '../screens/HomeFeed';
import { HOME_FEED, GAME_FEED, CENTER_FEED, MESSAGE_FEED, CALENDAR_FEED } from '@constants/screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CenterActionButtons from '@screens/CenterActionButtons';
import CustomBottomSheet from '@components/CustomBottomSheet';
import CalendarFeed from '@screens/CalendarFeed';
import {  CalendarImg, MapBottomImg, HomeBottomImg, Map, MessageImg, PlusBottom } from '../assets/images';
import { Color } from '../constants/common';
import { styles } from './TabNavigatorStyle';
import { ChatScreensStack } from './ChatScreensStack';
import ExploreFeedNavigator from './ExploreFeedNavigator';
import ChatFeed from '@screens/Chats';

const Tab = createBottomTabNavigator();
const TabNavigator = () => {
  const [showBottonSheet, setShowBottomSheet] = useState(false)
  const [rotation, setRotation] = useState(new Animated.Value(0));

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
    setShowBottomSheet(false)
  }

  const rotateInterpolation = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return(
  <>
  <Tab.Navigator initialRouteName="Home" screenOptions={({ route }) => ({
    headerShown: false,
    tabBarActiveBackgroundColor: Color.transparent,
    tabBarStyle: { backgroundColor: Color.tabBackground }
  })
  }>
    <Tab.Screen name={HOME_FEED} component={HomeFeed} options={{
      tabBarIcon: ({ focused }) => (
        <View style={styles.dotViewStyle}>
          <HomeBottomImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
          <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
        </View>
      ),
      tabBarLabel: '',
    }}></Tab.Screen>

    <Tab.Screen name={GAME_FEED} component={ExploreFeedNavigator} options={{
      tabBarIcon: ({ focused }) => (
        <View style={styles.dotViewStyle}>
          <MapBottomImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
          <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
        </View>
      ),
      tabBarLabel: '',
      tabBarLabelStyle: {
        backgroundColor: Color.transparent
      },
    }}></Tab.Screen>

    <Tab.Screen 
      name={CENTER_FEED} 
      component={CenterActionButtons} 
      options={{
        tabBarIcon: ({ focused }) => (
          <View style={styles.centerTabStyle}>
            <View style={styles.dotViewStyle}>
            <PlusBottom style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.centerTab]} />
            </View>
          </View>
        ),
        tabBarLabel: '',
      }}
      listeners={({navigation})=>({
        tabPress: event => {
          event.preventDefault();
          rotateIcon();
          setShowBottomSheet(prev => !prev)
        }
      })}
    ></Tab.Screen>

    <Tab.Screen name={MESSAGE_FEED} component={ChatFeed} options={{
      tabBarIcon: ({ focused }) => (
        <View style={styles.dotViewStyle}>
          <MessageImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
          <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
        </View>
      ),
      tabBarLabel: '',
    }}></Tab.Screen>

    <Tab.Screen name={CALENDAR_FEED} component={CalendarFeed} options={{
      tabBarIcon: ({ focused }) => (
        <View style={styles.dotViewStyle}>
          <CalendarImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
          <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
        </View>
      ),
      tabBarLabel: '',
    }}></Tab.Screen>
        
 </Tab.Navigator>

  <CustomBottomSheet visible={showBottonSheet} onClose={hideCenterActionButtons} >
    <View style={{bottom: 100}}>   
      {/* TODO: Need to set spacing and placing of action buttons */}
      <CenterActionButtons hideCenterActionButtons={hideCenterActionButtons}/>
    </View>
  </CustomBottomSheet>
  </>
);
}

export default TabNavigator;
