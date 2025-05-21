import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import * as screens from '../constants/screens';
import AddNewCourt from '@screens/AddNewCourt';
import AddCourtSuccess from '@screens/AddNewCourt/AddCourtSuccess';
import ViewCourt from '@screens/AddNewCourt/ViewCourt';
import CreateScheduleCourt from '@screens/AddNewCourt/CreateSchedule';
import CourtsInfo from '@screens/ExplorerFeed/Courts/CourtsInfo';
import CourtPlayers from '@screens/ExplorerFeed/Courts/CourtsInfo/CourtPlayers';
import ManageCourt from '@screens/ExplorerFeed/Courts/ManagedCourt';
const AddCourtStack = createStackNavigator();

const AddCourtNavigator = () => {
  return (
    <AddCourtStack.Navigator
      initialRouteName={screens.ADD_NEW_COURT}
      screenOptions={{ headerShown: false }}>
      <AddCourtStack.Screen
        name={screens.ADD_NEW_COURT}
        component={AddNewCourt}
      />
      <AddCourtStack.Screen
        name={screens.ADD_COURT_SUCCESS}
        component={AddCourtSuccess}
      />
      <AddCourtStack.Screen name={screens.VIEW_COURT} component={ViewCourt} />
      <AddCourtStack.Screen
        name={screens.SCHEDULE_COURT}
        component={CreateScheduleCourt}
      />
      <AddCourtStack.Screen name={screens.COURT_INFO} component={CourtsInfo} />
      <AddCourtStack.Screen
        name={screens.COURT_PLAYERS}
        component={CourtPlayers}
      />
      <AddCourtStack.Screen
        name={screens.MANAGE_COURT}
        component={ManageCourt}
      />
    </AddCourtStack.Navigator>
  );
};

export default AddCourtNavigator;
