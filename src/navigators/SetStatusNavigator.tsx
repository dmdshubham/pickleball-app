import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import SetStatus from '@screens/SetStatus';
import AvailabilitySet from '@screens/SetStatus/AvailabilitySet';
import GameResults from '@screens/SetStatus/GameResults';
import SavedGames from '@screens/SetStatus/SavedGames';
import { RootStackParamList } from '@types/common';
import AddAvailability from '@screens/SetStatus/AddTimeAvailability';

const SetStatusStack = createStackNavigator();

const SetStatusNavigator = ({
  route,
}: {
  route: { params: RootStackParamList['SetStatusNavigator'] };
}) => {
  return (
    <SetStatusStack.Navigator
      initialRouteName={screens.SET_STATUS}
      screenOptions={{ headerShown: false }}>
      <SetStatusStack.Screen
        name={screens.SET_STATUS}
        component={SetStatus}
        initialParams={route?.params}
      />
      <SetStatusStack.Screen
        name={screens.AVAILABILITY_SET}
        component={AvailabilitySet}
      />
      <SetStatusStack.Screen
        name={screens.GAME_RESULTS}
        component={GameResults}
      />
      <SetStatusStack.Screen
        name={screens.SAVED_GAMES}
        component={SavedGames}
      />
      <SetStatusStack.Screen
        name={screens.ADD_AVAILABILITY}
        component={AddAvailability}
      />
    </SetStatusStack.Navigator>
  );
};

export default SetStatusNavigator;
