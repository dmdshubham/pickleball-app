import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from '../navigators/TabNavigator';
import * as screens from '../constants/screens';
import SetStatusNavigator from './SetStatusNavigator';
import AddCourtNavigator from './AddCourtNavigator';
import ProfileSetLocation from '@screens/ProfileSetLocation';
import ProfileFavCourts from '@screens/ProfileFavCourts';
import FinalSuccess from '@screens/FinalSuccess';
import ProfileRatingNavigator from './ProfileRatingNavigator';
import ProfileAvailability from '@screens/ProfileAvailability';
import LoginSuccess from '@screens/Authentication/Login/LoginSuccess';
import PersonalInfo from '@screens/PersonalInfo';
import ProfileGameInfo from '@screens/ProfileGameInfo';
import SignupPassword from '@screens/Authentication/Signup/SignupPassword';
import WebViewScreen from '@screens/Webview';
import GameInfo from '@screens/GameInfo';
import GameInvite from '@screens/GameInvite';
import CreateNewGame from '@screens/CreateGame/CreateNewGame';
import GameInviteSuccess from '@screens/GameInviteSuccess';
import NewGameCourt from '@screens/CreateGame/NewGameCourt';
import CourtsInfo from '@screens/ExplorerFeed/Courts/CourtsInfo';
import NewGameSuccess from '@screens/CreateGame/NewGameSuccess';
import GroupChannelCreate from '@screens/Chats/GroupChannelCreate';
import GroupChannel from '@screens/Chats/GroupChannel';
import GroupChannelSettings from '@screens/Chats/GroupChannelSettings';
import GroupChannelMembers from '@screens/Chats/GroupChannelMembers';
import FileViewerScreen from '@screens/Chats/GroupChannel/FileViewerScreen';
import CreateGroup from '@screens/CreateGroup';
import GroupInviteSuccess from '@screens/GroupInviteSuccess';
import ChatGroupGames from '@screens/Chats/ChatGroupGames';
import ChatGroupCourts from '@screens/Chats/ChatGroupCourts';
import FriendList from '@screens/Chats/FriendList';
import InviteFriends from '@screens/Chats/InviteFriends';
import InviteFriendSuccess from '@screens/Chats/InviteFriendSuccess';
import FindContacts from '@screens/Contacts/FindContacts';
import ContactFriends from '@screens/Contacts/ContactFriends';
import SearchFollowers from '@screens/Followers/SearchFollowers';
import UserProfile from '@screens/UserProfile';
import BlockedList from '@screens/BlockedAccounts';
import UserProfileFollowerList from '@screens/UserProfile/UserProfileFollowerList';
import GameResults from '@screens/SetStatus/GameResults';
import SavedGames from '@screens/SetStatus/SavedGames';
import AddPlayers from '@screens/BracketBuilder/Scramble/AddPlayers';
import CreateAndPlay from '@screens/BracketBuilder/CreateAndPlay';
import PreviewGame from '@screens/BracketBuilder/PreviewGame';
import MatchesList from '@screens/BracketBuilder/KingOfCourt/MatchesList';
import InviteFriendsGroupContact from '@screens/BracketBuilder/Invite';
import InviteSuccess from '@screens/BracketBuilder/Invite/InviteSuccess';
import RecordGame from '@screens/BracketBuilder/RecordGame';
import RecordYourGames from '@screens/BracketBuilder/RecordYourGame';

import BracketCourtList from '@screens/BracketBuilder/KingOfCourt/BracketCourtList';
import PickupCreatedGames from '@screens/BracketBuilder/PickupCreatedGames';
import UpdateGameScore from '@screens/BracketBuilder/UpdateGameScore';
import SelectFormat from '@screens/BracketBuilder/SelectFormat';
import LookingToPlay from '@screens/HomeFeed/LookingToPlay';
import GameDayDetails from '@screens/BracketBuilder/GameDayDetails';
import UserProfileNavigator from './UserProfileNavigator';
import PlayerList from '@screens/BracketBuilder/PlayerList';
import UserProfileOther from '@screens/UserProfileOther';
import PendingResults from '@screens/UserProfile/PendingResults';
import HelpAndSupport from '@screens/HomeFeed/HelpAndSupport';
import UpdateRecordGameScore from '@screens/BracketBuilder/updateRecordGameScore';
import ScrambleBasicInfo from '@screens/BracketBuilder/Scramble/BasicInfo';
import BracketsNavigator from './BracketsNavigator';
import GroupChannelList from '@screens/Chats/GroupChannelList';
import CourtChannelList from '@screens/Chats/CourtChannelList';
import PrivateChannelList from '@screens/Chats/PrivateChannelList';
import EditChatGroup from '@screens/Chats/EditChatGroup';
import AddMemberToGroup from '@screens/Chats/AddMemberToGroup';
import MyGroupNavigator from './MyGroupNavigator';
import Notifications from '@screens/Notifications';
import NotificationsSettings from '@screens/Notifications/NotificationSettings';
import GameTier from '@screens/BracketBuilder/GameTier';
import GameTierEdit from '@screens/BracketBuilder/GameTierEdit';
import GameEditPlayer from '@screens/BracketBuilder/GameEditPlayer';
import GameInvitePlayer from '@screens/BracketBuilder/GameInvitePlayer';
import GameInviteGuest from '@screens/BracketBuilder/GameInviteGuest';
import GamePendingInvites from '@screens/HomeFeed/GamePendingInvites';
import ManageInvites from '@screens/BracketBuilder/Invite/ManageInvites';
import OrganizePlaySetting from '@screens/BracketBuilder/OrganizePlaySetting';
import ExistEditPlayer from '@screens/BracketBuilder/ExistEditPlayer';
import SearchUserForBlock from '@screens/BlockedAccounts/SearchUserForBlock';
import CourtGroupChannelMember from '@screens/Chats/CourtGroupChannelMember';
import NewsTab from '@screens/HomeFeed/NewsTab';
import EventsTourney from '@screens/EventsTourney';
import DealsTab from '@screens/HomeFeed/DealsTab';
import { View } from 'react-native';
import Text from '@components/Text';
import Config from 'react-native-config';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from '@components/BottomView/styles';
import ConnectPartners from '@screens/BracketBuilder/ConnectPartners';
import { useDeepLinkHandler } from '@redux/hooks/useDeepLinkHandler';
import ImportContacts from '@screens/ExplorerFeed/components/ImportContacts';

const AppStack = createStackNavigator();

const AppNavigator = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  useDeepLinkHandler(); // NOTE : ADD DEEP LINKS INSIDE THIS HOOK ONLY DO NOT CREATE NEW HOOK AND CALL IT HERE.
  return (
    <View style={styles.navContainer}>
      {Config.ENV === 'dev' || Config.ENV === 'stage' ? (
        <View style={styles.developmentContainer}>
          <Text
            content={'Labels.common.DEVELOPMENT'}
            style={styles.developmentText}
          />
        </View>
      ) : null}
      <AppStack.Navigator screenOptions={{ headerShown: false }}>
        <AppStack.Screen
          name={screens.TAB_NAVIGATOR}
          component={TabNavigator}
        />
        <AppStack.Screen
          name={screens.SET_STATUS_NAVIGATOR}
          component={SetStatusNavigator}
        />
        <AppStack.Screen
          name={screens.ADD_COURT_NAVIGATOR}
          component={AddCourtNavigator}
        />
        <AppStack.Screen
          name={screens.PROFILE_SET_LOCATION}
          component={ProfileSetLocation}
        />
        <AppStack.Screen
          name={screens.PROFILE_FAV_COURTS}
          component={ProfileFavCourts}
        />
        <AppStack.Screen
          name={screens.FINAL_SUCCESS}
          component={FinalSuccess}
        />
        <AppStack.Screen
          name={screens.PROFILE_AVAILABILITY}
          component={ProfileAvailability}
        />
        <AppStack.Screen
          name={screens.PROFILE_RATING_NAVIGATION}
          component={ProfileRatingNavigator}
        />
        <AppStack.Screen
          name={screens.LOGIN_SUCCESS}
          component={LoginSuccess}
        />
        <AppStack.Screen
          name={screens.PERSONAL_INFO}
          component={PersonalInfo}
        />
        <AppStack.Screen
          name={screens.PROFILE_GAME_INFO}
          component={ProfileGameInfo}
        />
        <AppStack.Screen name={screens.BOTTOM_TAB} component={AppNavigator} />
        <AppStack.Screen
          name={screens.SIGNUP_PASSWORD}
          component={SignupPassword}
        />
        <AppStack.Screen name={screens.WEBVIEW} component={WebViewScreen} />
        <AppStack.Screen name={screens.GAME_INFO} component={GameInfo} />
        <AppStack.Screen name={screens.GAME_INVITE} component={GameInvite} />
        <AppStack.Screen
          name={screens.CREATE_NEW_GAME}
          component={CreateNewGame}
        />
        <AppStack.Screen
          name={screens.GAME_INVITE_SUCCESS}
          component={GameInviteSuccess}
        />
        <AppStack.Screen
          name={screens.NEW_GAME_COURT}
          component={NewGameCourt}
        />
        <AppStack.Screen
          name={screens.NEW_GAME_SUCCESS}
          component={NewGameSuccess}
        />
        <AppStack.Screen name={screens.COURT_INFO} component={CourtsInfo} />
        <AppStack.Group>
          <AppStack.Screen
            name={screens.GROUP_CHANNEL_CREATE}
            component={GroupChannelCreate}
          />
          <AppStack.Screen
            name={screens.GROUP_CHANNEL}
            component={GroupChannel}
          />
          <AppStack.Screen
            name={screens.GROUP_CHANNEL_SETTINGS}
            component={GroupChannelSettings}
          />
          <AppStack.Screen
            name={screens.GROUP_CHANNEL_MEMBERS}
            component={GroupChannelMembers}
          />
          <AppStack.Screen
            name={screens.FILE_VIEWER_SCREEN}
            component={FileViewerScreen}
          />
          <AppStack.Screen name={screens.FRIEND_LIST} component={FriendList} />
          <AppStack.Screen
            name={screens.INVITE_FRIENDS}
            component={InviteFriends}
          />
          <AppStack.Screen
            name={screens.INVITE_FRIEND_SUCCESS}
            component={InviteFriendSuccess}
          />
        </AppStack.Group>
        <AppStack.Screen name={screens.CREATE_GROUP} component={CreateGroup} />
        <AppStack.Screen
          name={screens.GROUP_INVITE_SUCCESS}
          component={GroupInviteSuccess}
        />
        <AppStack.Screen
          name={screens.CHAT_GROUP_GAMES}
          component={ChatGroupGames}
        />
        <AppStack.Screen
          name={screens.CHAT_GROUP_COURTS}
          component={ChatGroupCourts}
        />
        <AppStack.Screen
          name={screens.FIND_CONTACTS}
          component={FindContacts}
        />
        <AppStack.Screen
          name={screens.CONTACT_FRIENDS}
          component={ContactFriends}
        />
        <AppStack.Screen
          name={screens.SEARCH_FOLLOWERS}
          component={SearchFollowers}
        />
        <AppStack.Screen name={screens.USER_PROFILE} component={UserProfile} />
        <AppStack.Screen
          name={screens.USER_PROFILE_OTHER}
          component={UserProfileOther}
        />
        <AppStack.Screen
          name={screens.HELP_SUPPORT}
          component={HelpAndSupport}
        />
        <AppStack.Screen name={screens.BLOCKED_LIST} component={BlockedList} />
        <AppStack.Screen
          name={screens.SEARCH_USER_FOR_BLOCK}
          component={SearchUserForBlock}
        />

        <AppStack.Screen
          name={screens.USER_PROFILE_FOLLOWER_LIST}
          component={UserProfileFollowerList}
        />
        <AppStack.Screen
          name={screens.BRACKET_INVITE_PLAYERS}
          component={InviteFriendsGroupContact}
        />
        <AppStack.Screen
          name={screens.MANAGE_INVITES}
          component={ManageInvites}
        />
        <AppStack.Screen
          name={screens.INVITE_SUCCESS}
          component={InviteSuccess}
        />
        <AppStack.Screen name={screens.GAME_RESULTS} component={GameResults} />
        <AppStack.Screen name={screens.SAVED_GAMES} component={SavedGames} />
        <AppStack.Screen
          name={screens.SCRAMBLE_BASIC_INFO}
          component={ScrambleBasicInfo}
        />
        <AppStack.Screen name={screens.ADD_PLAYEERS} component={AddPlayers} />
        <AppStack.Screen
          name={screens.CREATE_AND_PLAY}
          component={CreateAndPlay}
        />
        <AppStack.Screen
          name={screens.BRACKET_GAME_PREVIEW}
          component={PreviewGame}
        />
        <AppStack.Screen
          name={screens.BRACKET_MATCH_LIST}
          component={MatchesList}
        />
        <AppStack.Screen
          name={screens.RECORD_GAME_SCREEN}
          component={RecordGame}
        />
        <AppStack.Screen
          name={screens.RECORD_YOUR_GAMES}
          component={RecordYourGames}
        />
        <AppStack.Screen
          name={screens.BRACKET_COURT_LIST}
          component={BracketCourtList}
        />
        <AppStack.Screen
          name={screens.PICKUP_CREATED_GAMES}
          component={PickupCreatedGames}
          options={({ route }) => ({
            gestureEnabled: route?.params?.gestureEnabled !== false,
          })}
        />
        <AppStack.Screen
          name={screens.UPDATE_GAME_SCORE}
          component={UpdateGameScore}
        />
        <AppStack.Screen
          name={screens.LOOKING_TO_PLAY}
          component={LookingToPlay}
        />
        <AppStack.Screen
          name={screens.SELECT_FORMAT}
          component={SelectFormat}
        />
        <AppStack.Screen
          name={screens.GAME_DAY_DETAILS}
          component={GameDayDetails}
        />
        <AppStack.Screen
          name={screens.USER_PROFILE_NAVIGATOR}
          component={UserProfileNavigator}
        />
        <AppStack.Screen name={screens.PLAYER_LIST} component={PlayerList} />
        <AppStack.Screen
          name={screens.PENDING_RESULTS}
          component={PendingResults}
        />
        <AppStack.Screen
          name={screens.UPDATE_RECORD_GAME_SCORE}
          component={UpdateRecordGameScore}
        />
        <AppStack.Screen
          name={screens.GROUP_CHAT}
          component={GroupChannelList}
        />
        <AppStack.Screen
          name={screens.COURT_CHAT}
          component={CourtChannelList}
        />
        <AppStack.Screen
          name={screens.PRIVATE_CHAT}
          component={PrivateChannelList}
        />
        <AppStack.Screen
          name={screens.EDIT_CHAT_GROUP}
          component={EditChatGroup}
        />
        <AppStack.Screen
          name={screens.ADD_MEMBER_CHAT_GROUP}
          component={AddMemberToGroup}
        />
        <AppStack.Screen
          name={screens.MY_GROUPS}
          component={MyGroupNavigator}
        />
        <AppStack.Screen
          name={screens.NOTIFICATIONS}
          component={Notifications}
        />
        <AppStack.Screen name={screens.NEWS_TAB} component={NewsTab} />
        <AppStack.Screen name={screens.DEALS_TAB} component={DealsTab} />
        <AppStack.Screen
          name={screens.EVENTS_TOURNEY}
          component={EventsTourney}
        />
        <AppStack.Screen
          name={screens.NOTIFICATIONS_SETTINGS}
          component={NotificationsSettings}
        />
        <AppStack.Screen name={screens.GAME_TIER} component={GameTier} />
        <AppStack.Screen
          name={screens.GAME_TIER_EDIT}
          component={GameTierEdit}
        />
        <AppStack.Screen
          name={screens.GAME_PLAYER_EDIT}
          component={GameEditPlayer}
        />
        <AppStack.Screen
          name={screens.EXIST_PLAYER_EDIT}
          component={ExistEditPlayer}
        />
        <AppStack.Screen
          name={screens.GAME_INVITE_PLAYER}
          component={GameInvitePlayer}
        />
        <AppStack.Screen
          name={screens.GAME_INVITE_GUEST}
          component={GameInviteGuest}
        />
        <AppStack.Screen
          name={screens.THREE_DAY_SCHEDULE}
          component={GamePendingInvites}
        />
        <AppStack.Screen
          name={screens.HOSTED_GAMES}
          component={GamePendingInvites}
        />
        <AppStack.Screen
          name={screens.PENDING_GAME_INVITES}
          component={GamePendingInvites}
        />
        <AppStack.Screen
          name={screens.ORGANIZE_PLAY_SETTING}
          component={OrganizePlaySetting}
        />
        <AppStack.Screen
          name={screens.COURT_GROUP_CHANNEL_MEMBER}
          component={CourtGroupChannelMember}
        />
        <AppStack.Screen
          name={screens.CONNECT_PARTNERS}
          component={ConnectPartners}
        />
        <AppStack.Screen
          name={screens.CONTACT_IMPORT}
          component={ImportContacts}
        />
      </AppStack.Navigator>
    </View>
  );
};

export default AppNavigator;
