import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  ADD_GROUP_FRIENDS,
  ADD_NEW_GROUP,
  GROUP_FRIENDS,
  MY_GROUPS_LIST,
} from '@constants/screens';
import MyGroups from '@screens/MyGroups';
import CreateGroup from '@screens/MyGroups/CreateGroup';
import GroupFriends from '@screens/MyGroups/GroupFriends';
import AddGroupFriends from '@screens/MyGroups/AddGroupFriends';

const Stack = createStackNavigator();

const MyGroupNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={MY_GROUPS_LIST} component={MyGroups} />
      <Stack.Screen name={ADD_NEW_GROUP} component={CreateGroup} />
      <Stack.Screen name={GROUP_FRIENDS} component={GroupFriends} />
      <Stack.Screen name={ADD_GROUP_FRIENDS} component={AddGroupFriends} />
    </Stack.Navigator>
  );
};

export default MyGroupNavigator;
