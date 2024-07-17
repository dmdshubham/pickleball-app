import React from 'react';
import {  View } from "react-native";
import HomeFeed from '../screens/home/HomeFeed';
import { HOME_FEED, GAME_FEED, CENTER_FEED, MESSAGE_FEED, CALENDAR_FEED } from '@constants/screens';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import GameFeed from "../screens/ExplorerFeed/GameFeed";
import {  CalendarImg, MapBottomImg, HomeBottomImg, Map, MessageImg, PlusBottom } from '../assets/images';
import { Color } from '../constants/common';
import { styles } from './TabNavigatorStyle';

const Tab = createBottomTabNavigator()
const TabNavigator = () => (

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
            tabBarLabel: "",
        }}></Tab.Screen>

        <Tab.Screen name={GAME_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <MapBottomImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",
            tabBarLabelStyle: {
                backgroundColor: Color.transparent
            },
        }}></Tab.Screen>

        <Tab.Screen name={CENTER_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.centerTabStyle}>
                    <View style={styles.dotViewStyle}>
                        <PlusBottom style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.centerTab]} />
                    </View>
                </View>
            ),
            tabBarLabel: "",
        }}></Tab.Screen>

        <Tab.Screen name={MESSAGE_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <MessageImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",
        }}></Tab.Screen>

        <Tab.Screen name={CALENDAR_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <CalendarImg style={[{ color: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]} />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",
        }}></Tab.Screen>
        
    </Tab.Navigator>
);

export default TabNavigator;