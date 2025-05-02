import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { MY_GROUPS_LIST } from '@constants/screens';
import MyGroups from '@screens/MyGroups';

const Stack = createStackNavigator();

const MyGroupNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={MY_GROUPS_LIST} component={MyGroups} />
    </Stack.Navigator>
  );
};

export default MyGroupNavigator;
