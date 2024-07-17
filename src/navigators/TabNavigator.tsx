import React from 'react';
import { Image, View } from "react-native";
import HomeFeed from '../screens/home/HomeFeed';
import { HOME_FEED, GAME_FEED, CENTER_FEED, MESSAGE_FEED, CALENDAR_FEED } from '@constants/screens';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import GameFeed from "../screens/ExplorerFeed/GameFeed";
import { CALENDARBOTTOM, CENTERBOTTOM, HOMEBOTTOM, MAPBOTTOM, MESSAGEBOTTOM } from '../assets/images';
import { Color, ResizeMode } from '../constants/common';
import { styles } from './TabNavigatorStyle';
const Tab = createBottomTabNavigator()

const TabNavigator = () => (

    <Tab.Navigator initialRouteName="Home" screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveBackgroundColor: Color.transparent,
        tabBarStyle: { backgroundColor: Color.tabBackground }
    }
    )
    }>
        <Tab.Screen name={HOME_FEED} component={HomeFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <Image
                        resizeMode={ResizeMode.contain}
                        style={[{ tintColor: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]}
                        source={HOMEBOTTOM} />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",

        }}></Tab.Screen>

        <Tab.Screen name={GAME_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <Image
                        resizeMode={ResizeMode.contain}
                        style={[{ tintColor: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]}
                        source={MAPBOTTOM
                        } />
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
                        <Image
                            resizeMode={ResizeMode.contain}
                            style={[{ tintColor: focused ? Color.white : Color.tabUnselected }, styles.centerTab]}
                            source={CENTERBOTTOM
                            } />
                    </View>
                </View>
            ),
            tabBarLabel: "",

        }}></Tab.Screen>
        <Tab.Screen name={MESSAGE_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <Image
                        resizeMode={ResizeMode.contain}
                        style={[{ tintColor: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]}
                        source={MESSAGEBOTTOM
                        } />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",

        }}></Tab.Screen>
        <Tab.Screen name={CALENDAR_FEED} component={GameFeed} options={{
            tabBarIcon: ({ focused }) => (
                <View style={styles.dotViewStyle}>
                    <Image
                        resizeMode={ResizeMode.contain}
                        style={[{ tintColor: focused ? Color.white : Color.tabUnselected }, styles.bottomTabIcon]}
                        source={CALENDARBOTTOM
                        } />
                    <View style={[{ backgroundColor: focused ? Color.arcticLime : Color.transparent }, styles.roundedViewStyle]}></View>
                </View>
            ),
            tabBarLabel: "",

        }}></Tab.Screen>
    </Tab.Navigator>
);

export default TabNavigator;