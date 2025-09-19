import { combineReducers } from '@reduxjs/toolkit';
import { ActionType } from '@constants/common';
import courtsSlice from './courtsSlice';
import authSlice from './authSlice';
import signupSlice from './signupSlice';
import validEmailSlice from './validEmailSlice';
import profileSlice from './profileSlice';
import favCourtLocationSlice from './favCourtLocationSlice';
import getFavCourtLocationSlice from './getFavCourtLocationSlice';
import duprSlice from './duprSlice';
import gameInfoSlice from './gameInfoSlice';
import getUserDetailsSlice from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import updateUserDetailsSlice from '@screens/PersonalInfo/reducers/updateUserDetailsSlice';
import getAvailableTimeSlice from '@screens/ProfileAvailability/reducers/getAvailableTimeSlice';
import saveAvailableTimeSlice from '@screens/ProfileAvailability/reducers/saveAvailableTimeSlice';
import ratingsSlice from './ratingsSlice';
import newsSlice from './newsSlice';
import logoutSlice from '@screens/HomeFeed/YourProfile/reducers/logoutSlice';
import changePasswordSlice from './changePasswordSlice';
import getGameInfoSlice from './getGameInfoSlice';
import authStackSlice from './authStackSlice';
import authRolesSlice from './authRoles';
import dealsSlice from './dealsSlice';
import emailVerificationSlice from './emailVerificationSlice';
import getAdvertiseSlice from './getAdvertiseSlice';
import zonesSlice from './zonesSlice';
import calendarGameSlice from './calendarGameSlice';
import amenities from './amenitiesSlice';
import netlines from './netlinesSlice';
import bottomTabActionSlice from './bottomTabActionSlice';
import courtImage from './courtImageSlice';
import userStatus from './statusSlice';
import getPaddles from './paddleSlice';
import tournamentSlice from './tournamentSlice';
import eventsTourneySlice from './eventsTourneySlice';
import myGroupsSlice from './myGroupsSlice';
import recentCourts from './recentCourtsSlice';
import createNewGroupSlice from './createGroupSlice';
import scheduleSlice from './scheduleSlice';
import joinGameSlice from './joinGameSlice';
import gameSettingSlice from '@screens/GameInfo/reducers/gameSettingSlice';
import sendbirdChatSlice from './sendbirdChatSlice';
import joinGroupSlice from './joinGroupSlice';
import deleteAccountSlice from '@screens/HomeFeed/Account/reducers/deleteAccountSlice';
import blockUserList from './blockUserListSlice';
import friendsPlaySlice from './friendsPlaySlice';
import gameDetailSlice from './gameDetailSlice';
import blockUsersSlice from '../../screens/UserProfile/reducers/blockUserSlice';
import unblockUsersSlice from '../../screens/UserProfile/reducers/unblockUserSlice';
import reportUsersSlice from '../../screens/UserProfile/reducers/reportUserSlice';
import gameRequestSlice from './gameRequestSlice';
import inviteToGameSlice from './inviteToGameSlice';
import forgotPasswordSlice from '@screens/ResetPassword/reducers/forgotPasswordSlice';
import ssoForgotPasswordSlice from './ssoForgotPasswordSlice';
import contactSupportSlice from './contactSupportSlice';
import userGroupSlice from './getUserGroupsSlice';
import getPickupGameDetailsSlice from './getPickupGameDetailsSlice';
import friendsPlayingListSlice from '@screens/HomeFeed/NearbyTab/reducers/friendsPlayingSlice';
import upcomingGameSlice from '@screens/HomeFeed/NewsTab/reducers/upcomingGameSlice';
import removeFromGameSlice from './removeFromGameSlice';
import editPickupGameDetailsSlice from './editPickupGameDetailsSlice';
import createPoolGameDaySlice from './createPoolGameDaySlice';
import locationsByGroupIdSlice from './getLocationByGroupIdSlice';
import getPoolGameDaySlice from './getPoolGameDaySlice';
import getLeaderBoardDataSlice from '../../screens/BracketBuilder/LeaderBoard/reducers/getLeaderBoardSlice';
import matchesByGroupIdSlice from './groupMatchesSlice';
import patchGameCompleteSlice from '../../screens/BracketBuilder/LeaderBoard/reducers/gameCompleteSlice';
import startOverMatchesSlice from '../reducers/startOverMatchesSlice';
import bracketSlice from './bracketsSlice';
import homeFeedStats from './homeFeedStats';
import nearByGameSlice from './nearByGameSlice';
import stateAndCountrySlice from './stateAndCountrySlice';
import friendsListSlice from '@screens/Friends/reducers/friendsListSlice';
import invitedListSlice from '@screens/BracketBuilder/Invite/ManageInvites/reducers/invitedListSlice';
import groupsListSlice from '@screens/BracketBuilder/Invite/ManageInvites/reducers/groupsListSlice';
import pendingInviteSlice from '@screens/Friends/reducers/pendingInviteSlice';
import pendingRequestSlice from '@screens/Friends/reducers/pendingRequestSlice';
import handleRequestSlice from '@screens/UserProfile/reducers/handleRequestSlice';
import removeFriendSlice from '@screens/Friends/reducers/removeFirendSlice';
import resendInvitesSlice from '@screens/UserProfile/reducers/handlePendingInviteSlice';
import deletePendingInviteSlice from '@screens/UserProfile/reducers/deletePendingInviteSlice';
import getFriendsCountSlice from '@screens/Friends/reducers/getFriendsCountSlice';
import lookupTimezonesSlice from '@screens/HomeFeed/YourProfile/reducers/lookupTimezonesSlice';
import lookupRatingsSlice from '@screens/HomeFeed/YourProfile/reducers/lookupRatingsSlice';
import ghostModeFriendsRequestSlice from '@screens/UserProfile/GhostMode/reducers/friendRequestSlice';
import connectByFriendsRequestSlice from './connectByFriendRequestSlice';
import manualInviteSlice from '../../screens/UserProfile/reducers/manualInviteSlice';
import tinyUrlSlice from './tinyUrlSlice';
import gameFiltersSlice from './gameFilters';
import courtsFiltersSlice from './courtsFilters';
import friendsFiltersSlice from './friendsFilters';
import friendsLookingFiltersSlice from './friendsLookingFilters';
import findFriendsFiltersSlice from './findFriendsFilters';
import getNotificationSlice from '../../screens/Notifications/reducers/getNotificationSlice';
import notificationPreferenceSlice from './notificationPreferenceSlice';
import locationServiceSlice from './locationService';
import tierListSliceSlice from '@screens/BracketBuilder/GameTier/reducers/getTierListSlice';
import hostedGamesSlice from '@redux/reducers/hostedGamesSlice';
import addTimeInviteSlice from '@screens/BracketBuilder/GameTierEdit/reducers/AddTimeInviteSlice';
import inviteMembersSlice from '@screens/BracketBuilder/Invite/reducers/inviteMembersSlice';
import deleteMemberSlice from '@screens/BracketBuilder/Invite/reducers/deleteMemberSlice';
import getInvitePlayerAndGroupSlice from '@screens/BracketBuilder/Invite/reducers/getInvitePlayerAndGroupsSlice';
import intiveTier1Slice from '@screens/BracketBuilder/GameTier/reducers/intiveTierSlice';
import getFrequentFriendListSlice from '@screens/BracketBuilder/Invite/reducers/getFrequentFriendList';
import generateMyProfileLinkSlice from '@screens/UserProfile/reducers/generateMyProfileLinkSlice';
import saveNotificationSlice from '@screens/Notifications/reducers/saveNotificationSlice';
import deleteNotificationSlice from '@screens/Notifications/reducers/deleteNotificationSlice';
import readNotificationSlice from '@screens/Notifications/reducers/readNotificationSlice';
import getUnreadNotificationSlice from '@screens/Notifications/reducers/getUnreadNotificationSlice';
import deleteAllNotificationSlice from '@screens/Notifications/reducers/deleteAllNotificationSlice';
import readAllNotificationSlice from '@screens/Notifications/reducers/readAllNotificationSlice';
import replaceGameInviteSlice from '@screens/GameInvite/reducers/replaceGameInviteSlice';
const appReducer = combineReducers({
  authRoles: authRolesSlice,
  authStack: authStackSlice,
  courts: courtsSlice,
  login: authSlice,
  signup: signupSlice,
  validEmail: validEmailSlice,
  profileSlice: profileSlice,
  favCourtLocation: favCourtLocationSlice,
  getFavCourtLocation: getFavCourtLocationSlice,
  duprSlice: duprSlice,
  gameInfoSlice: gameInfoSlice,
  getUserDetails: getUserDetailsSlice,
  updateUserDetails: updateUserDetailsSlice,
  saveAvailableTime: saveAvailableTimeSlice,
  getAvailableTime: getAvailableTimeSlice,
  getUserRatingsApi: ratingsSlice,
  homeNews: newsSlice,
  changePassword: changePasswordSlice,
  logoutSlice: logoutSlice,
  getGameInfo: getGameInfoSlice,
  homeDeals: dealsSlice,
  emailVerification: emailVerificationSlice,
  getAdvertise: getAdvertiseSlice,
  getZones: zonesSlice,
  calenderGameEvents: calendarGameSlice,
  amenities: amenities,
  netlines: netlines,
  bottomTabActions: bottomTabActionSlice,
  courtImage: courtImage,
  userStatus: userStatus,
  getPaddles: getPaddles,
  tournaments: tournamentSlice,
  eventsTourney: eventsTourneySlice,
  myGroups: myGroupsSlice,
  recentCourts: recentCourts,
  createNewGroup: createNewGroupSlice,
  mySchedule: scheduleSlice,
  joinGame: joinGameSlice,
  gameSettingSlice: gameSettingSlice,
  sendBirdChat: sendbirdChatSlice,
  joinGroup: joinGroupSlice,
  deleteAccount: deleteAccountSlice,
  blockUserList: blockUserList,
  friendsPlay: friendsPlaySlice,
  gameDetails: gameDetailSlice,
  blockUserSlice: blockUsersSlice,
  unblockUserSlice: unblockUsersSlice,
  reportUsersSlice: reportUsersSlice,
  gameRequestSlice: gameRequestSlice,
  inviteToGame: inviteToGameSlice,
  forgotPasswordSlice: forgotPasswordSlice,
  ssoForgotPasswordSlice: ssoForgotPasswordSlice,
  contactSupportSlice: contactSupportSlice,
  userGroup: userGroupSlice,
  pickupGameDetails: getPickupGameDetailsSlice,
  friendsPlayingListSlice: friendsPlayingListSlice,
  upcomingGameSlice: upcomingGameSlice,
  removePlayerFromGame: removeFromGameSlice,
  editPickupGameDetails: editPickupGameDetailsSlice,
  createPoolGameDay: createPoolGameDaySlice,
  locationsByGroupId: locationsByGroupIdSlice,
  getPoolGameDay: getPoolGameDaySlice,
  getLeaderBoardDataSlice: getLeaderBoardDataSlice,
  matchesByGroupId: matchesByGroupIdSlice,
  patchGameCompleteSlice: patchGameCompleteSlice,
  startOverMatches: startOverMatchesSlice,
  bracketGame: bracketSlice,
  statsData: homeFeedStats,
  nearByGameSlice: nearByGameSlice,
  stateAndCountry: stateAndCountrySlice,
  friendsListSlice: friendsListSlice,
  invitedListSlice: invitedListSlice,
  groupsListSlice: groupsListSlice,
  pendingInviteSlice: pendingInviteSlice,
  pendingRequestSlice: pendingRequestSlice,
  handleRequestSlice: handleRequestSlice,
  removeFriendSlice: removeFriendSlice,
  resendInvitesSlice: resendInvitesSlice,
  deletePendingInviteSlice: deletePendingInviteSlice,
  getFriendsCountSlice: getFriendsCountSlice,
  lookupTimezonesSlice: lookupTimezonesSlice,
  lookupRatingsSlice: lookupRatingsSlice,
  ghostModeFriendsRequestSlice: ghostModeFriendsRequestSlice,
  connectByFriendsRequestSlice: connectByFriendsRequestSlice,
  manualInviteSlice: manualInviteSlice,
  tinyUrl: tinyUrlSlice,
  gameFilters: gameFiltersSlice,
  courtsFilters: courtsFiltersSlice,
  friendsFilters: friendsFiltersSlice,
  friendsLookingFilters: friendsLookingFiltersSlice,
  findFriendsFilters: findFriendsFiltersSlice,
  getNotificationSlice: getNotificationSlice,
  notificationPreferences: notificationPreferenceSlice,
  locationService: locationServiceSlice,
  tierListSliceSlice: tierListSliceSlice,
  hostedGamesSlice: hostedGamesSlice,
  addTimeInviteSlice: addTimeInviteSlice,
  inviteMembersSlice: inviteMembersSlice,
  deleteMemberSlice: deleteMemberSlice,
  getInvitePlayerAndGroupSlice: getInvitePlayerAndGroupSlice,
  intiveTier1Slice: intiveTier1Slice,
  getFrequentFriendListSlice: getFrequentFriendListSlice,
  myProfileLink: generateMyProfileLinkSlice,
  saveNotificationSlice: saveNotificationSlice,
  deleteNotificationSlice: deleteNotificationSlice,
  readNotificationSlice: readNotificationSlice,
  getUnreadNotificationSlice: getUnreadNotificationSlice,
  deleteAllNotificationSlice: deleteAllNotificationSlice,
  readAllNotificationSlice: readAllNotificationSlice,
  // replaceGameInviteSlice: replaceGameInviteSlice,
});

const rootReducer = (state, action) => {
  if (action.type === ActionType.LOGOUT) {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

export default rootReducer;
