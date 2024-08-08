import { GROUP_CHANNEL, GROUP_CHANNEL_CREATE, GROUP_CHANNEL_LIST, GROUP_CHANNEL_MEMBERS, GROUP_CHANNEL_SETTINGS } from "@constants/screens";
import { createStackNavigator } from "@react-navigation/stack";
import GroupChannel from "@screens/Chats/GroupChannel";
import GroupChannelCreate from "@screens/Chats/GroupChannelCreate";
import GroupChannelList from "@screens/Chats/GroupChannelList";
import GroupChannelSettings from "@screens/Chats/GroupChannelSettings";
import GroupChannelMembers from "@screens/Chats/GroupChannelMembers";

const Stack = createStackNavigator();

export const ChatScreensStack = () => {
  return (
    <Stack.Navigator initialRouteName={GROUP_CHANNEL_LIST} screenOptions={{headerShown: false}}>
      <Stack.Screen name={GROUP_CHANNEL_LIST} component={GroupChannelList} />
      <Stack.Screen name={GROUP_CHANNEL_CREATE} component={GroupChannelCreate} />
      <Stack.Screen name={GROUP_CHANNEL} component={GroupChannel} />
      <Stack.Screen name={GROUP_CHANNEL_SETTINGS} component={GroupChannelSettings} />
      <Stack.Screen name={GROUP_CHANNEL_MEMBERS} component={GroupChannelMembers} />
    </Stack.Navigator>
  );
};