import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ADD_NEW_GROUP, MY_GROUPS_LIST } from '@constants/screens';
import MyGroups from '@screens/MyGroups';
import CreateGroup from '@screens/MyGroups/CreateGroup';

const Stack = createStackNavigator();

const MyGroupNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={MY_GROUPS_LIST} component={MyGroups} />
      <Stack.Screen name={ADD_NEW_GROUP} component={CreateGroup} />
    </Stack.Navigator>
  );
};

export default MyGroupNavigator;
