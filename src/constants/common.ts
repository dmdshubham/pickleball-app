/**
 * This file to create all appwide constants
 * We can add Colors, Dimentions, Sizes, Weights etc etc
 * Note : As per the requirements we can add more constants in this file
 */

import { Dimensions } from 'react-native';
import { Labels } from './labels';
import { SliderValues } from '@enums/ENUM';

export enum Color {
  arcticLime = '#D9F518',
  chineseBlack = '#15121E',
  eerieBlack = '#191622',
  dimGray = '#67656D',
  white = '#FFFFFF',
  iris = '#572BD6',
  lightSilver = '#d9d9d9',
  charlestonGreen = '#2b2933',
  gray = '#807d85',
  black = '#000000',
  frenchFuchsia = '#ff4a94',
  spanishGray = '#949499',
  raisinBlack = '#262626',
  cadetGrey = '#99a3b3',
  mediumPurple = '#8f70e3',
  lavenderGray = '#c7c4c7',
  silverChalice = '#adabb0',
  eerieBlack2 = '#1a1721',
  lotion = '#fafafa',
  onyx = '#383840',
  darkLiver = '#4d4d4d',
  spanishGrayMedium = '#999999',
  chineseSilver = '#cccccc',
  paleCyan = '#82e0ff',
  princessPerfume = '#ff8cc9',
  paleViolet = '#c2a8fa',
  platinum = '#e3e3e3',
  lightSalmonPink = '#f7a39d',
  stateGreen = '#003333',
  darkJungleGreen = '#121a26',
  chineseBlack2 = '#171717',
  hanPurple = '#5929d9',
  americanOrange = '#ff8a00',
  silverSand = '#c4c4c4',
  romanSilver = '#808a8f',
  antiFlashWhite = '#f2f5f5',
  yankeesBlue = '#212938',
  darkOrchid = '#ab2ed9',
  liberty = '#594fa1',
  aquaMarine1 = '#7F7D84',
  greyDark = '#2C2934',
  transparent = 'transparent',
  yellow = '#ffdb4d',
  green = '#28a745',
  red = '#ff4d4d',
  tabUnselected = '#959499',
  tabBlack = '#1A1726',
  tabBackground = '#2B2934',
  purpleBlue = '#592AD8',
  skyBlue = '#89CFF0',
  pink = '#FF4B95',
  lightGrey = '#C6C5C8',
  darkBlue = '#133584',
  lightBlue = '#275bc0',
  dimBlue = '#3b5fae',
  rgbaBlack = 'rgba(0,0,0,0.3)',
  transparentGrey = 'rgba(103, 101, 109, 0.7)',
  Aero = '#81E1FF',
  borderColor = '#393741',
  lightWhite = '#ADACB0',
  transparentLightBlack = 'rgba(0, 0, 0, 0.5)',
  transparentLightWhite = 'rgba(256, 256, 256, 0.5)',
  transparentBlack80Percent = 'rgba(0, 0, 0, 0.8)',
  spanishDarkGray = '#475467',
  toastBackground = '#272727',
  errorRed = '#DE5242',
  lightGrayHeader = '#F1F1F1',
  softViolet = '#CBBDF2',
  jetBlack = '#060606',
  shadowGray = '#615F66',
  statusRed = '#B42318',
  textLight = '#D5D7DA',
  textGray = '#E7E7E7',
  shadedGray = 'rgba(57, 55, 65, 0.50)',
  raisinCharcoal = ' #24222B',
  transparentGrey90Per = 'rgba(103, 101, 109, 0.9)',
  velvetSmoke60Per = 'rgba(47, 43, 58, 0.5)',
  lightGray = '#717680',
  purpleLogo = '#5925DC',
  blueLogo = '#2970FF',
  orangeLogo = '#FF6600',
  lightOrangeLogo = '#FF692E',
  redLogo = '#F63D68',
  notificationUnreadBg = 'rgba(217, 245, 24, 0.10)',
  swipeGreen = '#087443',
  swipeRed = '#BC1B06',
  greyDim = '#414651',
  blue = '#3E1A9A',
  lightThemeBorder = '#DEE0E2',
  lightThemeDivider = '#DADCDF',
  lavenderBlue = '#D3CCF0',
  purpleLight = '#E9D7FE',
  utilGray = '#E9EAEB',
  homeBackground = '#F2F4F7',
  lightBlack = '#1A1A1A',
  mediumBlack = '#181D27',
  lightGrey2 = '#E9EAEB',
  whiteSmoke = '#F5F5F5',
  tomatoRed = '#F04438',
  lightRose = '#FEF3F2',
  deepGreen = '#079455',
  paleMintGreen = '#ECFDF3',
  backgroundDelete = '#BC1B0626',
  backgroundEdit = '#572BD626',
  lavenderBlush = '#EEE9FB',
  transparentBG = '#1C13334D',
  playerSwipeChatBG = 'rgba(9, 146, 80, 0.15)',
  playerSwipeEditBG = 'rgba(87, 43, 214, 0.15)',
  greenPrimary = '#17B26A',
  transparentBG = '#1C13334D',
  lightPink = '#EE46BC',
  lightGreen = '#DAEAE3',
  lightRed = '#F5DDDA',
  gameStatusRed = '#D92D20',
  gameStatusOrange = '#EF6820',
  blurBackground = 'rgba(28, 19, 51, 0.30)',
  subGray = '#535862',
  shadowCard = 'rgba(213, 200, 246, 0.3)',
  extraLightRed = '#FEE4E2',
  extraLightOrange = '#FDEAD7',
}

export enum POSITION {
  top = 'top',
  left = 'left',
  right = 'right',
  bottom = 'bottom',
}

export enum BorderRadius {
  extraSmall = 0,
  small1 = 2,
  small2 = 4,
  small3 = 6,
  small4 = 8,
  medium1 = 10,
  medium2 = 12,
  medium3 = 14,
  medium4 = 16,
  large1 = 18,
  large2 = 20,
  large3 = 22,
  large4 = 24,
  large5 = 30,
  large6 = 32,
  large7 = 40,
  large50 = 50,
  extraLarge = 200,
}

export enum POSITION {
  top = 'top',
  bottom = 'bottom',
  left = 'left',
  right = 'right',
}

export enum BorderWidth {
  extraSmall = 0,
  extraSmall03 = 0.5,
  extraSmall1 = 1.5,
  small1 = 1,
  extraSmall2 = 2,
  extraSmall3 = 3,
  small2 = 4,
  small3 = 6,
  small4 = 8,
  medium1 = 10,
  borderWidth2 = 2,
}

// Border Width, Thickness
export enum Thickness {
  small1 = 1,
  small2 = 2,
  medium1 = 3,
  medium2 = 4,
  large1 = 5,
  large2 = 6,
  xLarge1 = 7,
  xLarge2 = 8,
}

// Padding, Margin, Gap, or Relative Position
export enum Spacing {
  xxSmall = 0,
  xSmall1 = 1,
  small1 = 2,
  small2 = 4,
  small5 = 5,
  small3 = 6,
  small4 = 8,
  medium1 = 10,
  spacing11 = 11,
  medium2 = 12,
  medium3 = 14,
  medium4 = 16,
  large1 = 18,
  large2 = 20,
  large3 = 24,
  large4 = 26,
  xLarge1 = 28,
  xLarge2 = 30,
  xLarge3 = 32,
  xLarge4 = 34,
  xxLarge1 = 36,
  xxLarge2 = 38,
  xxLarge3 = 40,
  xxLarge4 = 42,
  xxxxLarge1 = 44,
  xxxLarge2 = 46,
  xxxLarge3 = 48,
  xxxLarge4 = 50,
  xxxLarge5 = 56,
  xxxxLarge2 = 60,
  xxxxLarge3 = 80,
  xxxxLarge4 = 85,
  spacing90 = 90,
  spacing100 = 100,
  spacing105 = 105,
  spacing120 = 120,
  spacing150 = 150,
  spacing156 = 156,
  spacing185 = 185,
  spacing198 = 198,
  spacing235 = 235,
  spacing350 = 350,
  spacing550 = 550,
  spacingPoint2 = 0.2,
  spacingPoint4 = 0.4,
  spacingPoint8 = 0.8,
  spacing216 = 216,
  spacing200 = 200,
  spacing70 = 70,
  spacing88 = 88,
  spacing15 = 15,
  spacing7 = 7,
  spacing3 = 3,
  spacing22 = 22,
  spacing77 = 77,
}

// Width, Height, Length
export enum Dimension {
  xxxxSmall1 = 0,
  xxxxSmall2 = 1,
  xxxSmall1 = 4,
  xxxSmall2 = 8,
  xxxSmall3 = 12,
  xxxSmall4 = 14,
  xxSmall1 = 16,
  xxSmall2 = 18,
  xxSmall3 = 20,
  xxSmall4 = 22,
  xSmall1 = 24,
  xSmall2 = 28,
  xSmall3 = 32,
  xSmall4 = 36,
  medium1 = 40,
  medium2 = 44,
  medium3 = 48,
  medium4 = 52,
  xLarge1 = 56,
  xLarge2 = 60,
  xLarge63 = 62,
  xLarge3 = 64,
  xLarge4 = 68,
  xxLarge1 = 72,
  xxLarge2 = 74,
  xxLarge3 = 76,
  xxLarge4 = 78,
  xxxLarge1 = 80,
  xxxLarge2 = 84,
  xxxLarge3 = 88,
  xxxLarge4 = 92,
  xxxxLarge1 = 96,
  xxxxLarge2 = 100,
  dimension102 = 102,
  dimension110 = 110,
  dimension120 = 120,
  dimension125 = 125,
  dimension129 = 129,
  dimension140 = 140,
  dimension145 = 145,
  dimension164 = 164,
  dimension194 = 194,
  dimension200 = 200,
  dimension230 = 230,
  dimension260 = 260,
  dimension295 = 295,
  dimension350 = 350,
  dimension680 = 350,
  dimension34 = 34,
  dimension54 = 54,
}

export enum IconSize {
  small = 8,
  medium1 = 10,
  medium2 = 12,
  medium3 = 14,
  medium4 = 16,
  large1 = 18,
  large2 = 20,
  large3 = 22,
  large4 = 24,
  large5 = 26,
  iconSize30 = 30,
  xlarge1 = 32,
  iconSize36 = 36,
  iconSize40 = 40,
  iconSize48 = 48,
}

export enum FlexDirection {
  column = 'column',
  row = 'row',
  wrap = 'wrap',
  columnReverse = 'column-reverse',
  rowReverse = 'row-reverse',
}

export enum FontWeight {
  thin = '100',
  extraLight = '200',
  light = '300',
  normal = '400',
  medium = '500',
  semiBold = '600',
  bold = '700',
  extraBold = '800',
  heavy = '900',
}

export enum FontSizes {
  fontSmall0 = 8,
  fontSmall1 = 11,
  fontSmall2 = 12,
  fontSmall3 = 13,
  fontSmall4 = 14,
  fontSmall5 = 15,
  fontMedium1 = 16,
  fontMedium2 = 17,
  fontMedium3 = 18,
  fontMedium4 = 19,
  fontMedium5 = 20,
  fontLarge1 = 22,
  fontLarge2 = 24,
  fontLarge3 = 26,
  fontLarge4 = 28,
  fontLarge5 = 30,
  fontLarge6 = 32,
  fontSize10 = 10,
}

export enum DateFormat {
  yyyy_mm_dd = 'yyyy-mm-dd',
  YYYY_MM_DD = 'YYYY-MM-DD',
  dd_mm_yyyy = 'dd-mm-yyyy',
  ddd_MMM_D_YYYY = 'ddd MMM D, YYYY',
  ddd_d_MMM = 'ddd, D MMM',
  MMMM = 'MMMM',
  MMM_D = 'MMM D',
  MMMM_YYYY = 'MMMM YYYY',
  YYYY = 'YYYY',
  MM = 'MM',
  HH_MM_A = 'hh:mm A',
  ddd_d_MMMM = 'ddd, D MMMM',
  DD = 'DD',
  MMM = 'MMM',
  YYYY_MM = 'YYYY-MM',
  ddd_MMM_DD_h_MM_A = 'ddd MMM DD h:mm A',
  MMM_DD_h_MM_A = 'MMM DD, h:mm A',
  MMM_DD_YYYY = 'MMM DD, YYYY',
  MMM_DD_YYY_h_MM_A = 'MMM DD YYYY, h:mm A',
  HH_mm = 'HH:mm',
  ddd_MMM_DD = 'ddd MMM DD',
  hh_mm_a = 'hh:mm a',
  hh_mm_A = 'hh:mmA',
  days = 'days',
  ddd = 'ddd',
  day = 'day',
  dddd_DD_MMM = 'dddd, DD MMM',
  YYYY_MM_DDTHH_mm_ss_z = 'YYYY-MM-DDTHH:mm:ss[Z]',
  dddd_MMM_DD = 'dddd MMM DD',
  D_MMMMM = 'D MMMM',
  H_MM_A_Z = 'h:mm A z',
  ddd_MM_D_h_mmA_z = 'ddd MMM D | h:mm A z',
  dddd_D = 'dddd D',
  mmA_z_ddd_MM_D_h = 'h:mm A z | ddd, MMM D',
  MMM_DD_h_MM_A_z = 'MMM DD, h:mm A z',
  ddd_MMM_DD_h_MM_A_z = 'dddd MMM DD h:mm A z',
  dddd = 'dddd',
  MMM_DD_h_mm_A_z = 'MMM DD h:mm A z',
  dddd_MMMM_DD = 'dddd MMMM DD',
  HH_mm_ss = 'HH:mm:ss',
  YYYY_MM_DD_HH_mm = 'YYYY-MM-DD HH:mm',
  DD_MMM_YYYY = 'DD MMM YYYY',
  YYYY_DD_MMM_hh_mm_A = 'YYYY-MM-DD hh:mm A',
  DDD_MMM_D = 'ddd, MMM D',
  ddd_MMM_DD_coma_h_MM_A_z = 'dddd MMM DD, h:mm A z',
  H_MM_A = 'h:mm A',
  Z = 'z',
  D = 'D',
  H_MMA = 'h:mmA',
}

export enum Alignment {
  left = 'left',
  right = 'right',
  center = 'center',
  flex_end = 'flex-end',
  stretch = 'stretch',
  space_between = 'space-between',
  space_around = 'space-around',
  flex_start = 'flex-start',
  space_evenly = 'space-evenly',
  baseline = 'baseline',
  auto = 'auto',
}

export enum textDecorationLine {
  underline = 'underline',
  lineThrough = 'line-through',
  none = 'none',
  solid = 'solid',
}

export enum Orientation {
  horizontal = 'horizontal',
  vertical = 'vertical',
}

export enum ButtonRole {
  primary = 'primary',
  secondary = 'secondary',
  default = 'default',
  transparentContainer = 'transparentContainer',
  transparentContainerActive = 'transparentContainerActive',
  transparentContainerYellow = 'transparentContainerYellow',
  transparentContainerYellowWithRightIcon = 'transparentContainerYellowWithRightIcon',
  duprConnectButton = 'duprConnectButton',
  transparentContainerActiveGreen = 'transparentContainerActiveGreen',
  primarySmallHeight = 'primarySmallHeight',
  primarySelected = 'PrimarySelected',
}

export enum ButtonSubType {
  filled = 'filled',
  bordered = 'bordered',
}

export enum Position {
  relative = 'relative',
  absolute = 'absolute',
  left = 'LEFT',
  right = 'RIGHT',
}
export enum ResizeMode {
  cover = 'cover',
  contain = 'contain',
  stretch = 'stretch',
}
export enum Fonts {
  sfProLight = 'SF-Pro-Display-Light', // 300
  sfProRegular = 'SF-Pro-Display-Regular', // 400
  sfProMedium = 'SF-Pro-Display-Medium', // 500
  sfProSemibold = 'SF-Pro-Display-Semibold', // 600
  sfProBold = 'SF-Pro-Display-Bold', // 700
  sfProBlack = 'SF-Pro-Display-Black', // 900

  workSansLight = 'WorkSans-Light', // 300
  workSansRegular = 'WorkSans-Regular', // 400
  workSansMedium = 'WorkSans-Medium', // 500
  workSansSemiBold = 'WorkSans-SemiBold', // 600
  workSansBold = 'WorkSans-Bold', // 700
  workSansExtraBold = 'WorkSans-ExtraBold', // 800
  workSansBlack = 'WorkSans-Black', // 900

  interLight = 'Inter-Light', // 300
  interRegular = 'Inter-Regular', // 400
  interItalic = 'Inter-Italic', // 400 italic
  interMedium = 'Inter-Medium', // 500
  interSemiBold = 'Inter-SemiBold', // 600
  interBold = 'Inter-Bold', // 700
  interExtraBold = 'Inter-ExtraBold', // 800
}
export enum FontStyles {
  normal = 'normal',
  italic = 'italic',
}

export enum Height {
  height0 = 0,
  height1 = 1,
  height2 = 2,
  height3 = 3,
  height5 = 5,
  height10 = 10,
  height14 = 14,
  height16 = 16,
  height20 = 20,
  height24 = 24,
  height26 = 26,
  height28 = 28,
  height30 = 30,
  height32 = 32,
  height33 = 33,
  height40 = 40,
  height45 = 45,
  height48 = 48,
  height50 = 50,
  height56 = 56,
  height60 = 60,
  height64 = 64,
  height70 = 70,
  height80 = 80,
  height85 = 85,
  height95 = 95,
  height100 = 100,
  height120 = 120,
  height132 = 132,
  height150 = 150,
  height160 = 160,
  height170 = 170,
  height180 = 180,
  height185 = 185,
  height190 = 190,
  height192 = 192,
  height195 = 195,
  height198 = 198,
  height200 = 200,
  height220 = 220,
  height250 = 250,
  height300 = 300,
  height314 = 314,
  height400 = 400,
}

export enum Width {
  width0 = 0,
  width1 = 1,
  width2 = 2,
  width3 = 3,
  width4 = 4,
  width5 = 5,
  width10 = 10,
  width16 = 16,
  width20 = 20,
  width24 = 24,
  width26 = 26,
  width28 = 28,
  width30 = 30,
  width32 = 32,
  width35 = 35,
  width40 = 40,
  width48 = 48,
  width50 = 50,
  width55 = 55,
  width60 = 60,
  width70 = 70,
  width76 = 76,
  width77 = 77,
  width80 = 80,
  width87 = 87,
  width106 = 106,
  width120 = 120,
  width180 = 180,
}

export const windowHeight = Dimensions.get('window').height;
export const windowWidth = Dimensions.get('window').width;

export const ScreenHeight = Dimensions.get('screen').height;
export const ScreenWidth = Dimensions.get('screen').width;

export enum Steps {
  Step1 = 1,
  Step2 = 2,
  Step3 = 3,
  Step4 = 4,
  Step5 = 5,
  Step6 = 6,
  Step7 = 7,
  Step8 = 8,
  Step9 = 9,
}

export enum Durations {
  Low = 500,
  Intermidiate = 1000,
  High = 1500,
  VeryHigh = 2000,
}

export enum Percentages {
  zero = '0%',
  percent5 = '5%',
  percent6 = '6%',
  percent7 = '7%',
  hundred = '100%',
  percent45 = '45%',
  percent48 = '48%',
  percent90 = '90%',
  percent95 = '95%',
  percent20 = '20%',
  percent23 = '23%',
  percent25 = '25%',
  percent30 = '30%',
  percent37 = '37%',
  percent15 = '15%',
  percent60 = '60%',
  percent65 = '65%',
  percent70 = '70%',
  percent73 = '73%',
  percent75 = '75%',
  percent80 = '80%',
  percent82 = '82%',
  percent85 = '85%',
  percent88 = '88%',
  percent40 = '40%',
  percent10 = '10%',
  percent50 = '50%',
  percent55 = '55%',
  percent110 = '110%',
  percent18 = '18%',
  percent92 = '92%',
  percent43 = '43%',
  percent35 = '35%',
  percent27 = '27%',
  percent38 = '38%',
  percent98 = '98%',
  percent108 = '108%',
}

export enum Keys {
  LOCATION_PERMISSION = 'locationPermission',
  TOKEN = 'token',
  EMAIL = 'email',
  LANGUAGE = 'language',
}

export enum Length {
  length0 = 0,
  length1 = 1,
  length2 = 2,
  length3 = 3,
  length4 = 4,
  length5 = 5,
  length6 = 6,
  length7 = 7,
  length8 = 8,
  length9 = 9,
  length10 = 10,
  length15 = 15,
  length20 = 20,
  length30 = 30,
  length31 = 31,
  length90 = 90,
  length80 = 80,
  length200 = 200,
}

export enum InputMode {
  decimal = 'decimal',
  email = 'email',
  none = 'none',
  numeric = 'numeric',
  search = 'search',
  tel = 'tel',
  text = 'text',
  url = 'url',
  done = 'done',
}

export enum RatingRange {
  all = '2.0-8.0',
  novice = '2.0-3.0',
  intermediate = '3.0-4.0',
  advanced = '4.0-5.0',
  expert = '5.0-5.5',
  pro = '5.5+',
}

export const ProMinLevel = '5.5';
export const ProMaxLevel = '8.0';

export enum StepsUI {
  personalInfo = 'personalInfo',
  uploadProfile = 'uploadProfile',
  birthday = 'birthday',
  enterCode = 'enterCode',
}
export const YourHandle = 'yourhandle'; // Temporary handle, when no nickname
export const DeletedAccountDate = {
  date_removed: '',
};
export enum SliceNames {
  authRoles = 'authRoles',
  authStack = 'authStack',
  auth = 'auth',
  courts = 'courts',
  favCourt = 'favCourt',
  getFavCourt = 'getFavCourt',
  signup = 'signup',
  validEmail = 'validEmail',
  gameInfo = 'gameInfo',
  profileImage = 'profileImage',
  getUser = 'getUser',
  updateUser = 'updateUser',
  dupr = 'dupr',
  saveAvailableTime = 'saveAvailableTime',
  userRatigns = 'userRatigns',
  getAvailableTime = 'getAvailableTime',
  deleteAvailableTime = 'deleteAvailableTime',
  homeFeedNews = 'homeFeedNews',
  changePassword = 'changePassword',
  logout = 'logout',
  getGameInfo = 'getGameInfo',
  homeFeedDeals = 'homeFeedDeals',
  authEmailVerification = 'auth/emailVerification',
  emailVerify = 'emailVerify',
  advertise = 'advertise',
  zone = 'zone',
  calendarGame = 'calendarGame',
  amenities = 'amenities',
  netlines = 'netlines',
  bottomTab = 'bottomTab',
  courtImage = 'courtImage',
  userStatus = 'userStatus',
  getPaddle = 'getPaddle',
  tournament = 'tournament',
  recentCourts = 'recentCourts',
  createNewGroup = 'createNewGroup',
  mySchedule = 'mySchedule',
  exploreGame = 'exploreGame',
  joinGame = 'joinGame',
  gameSetting = 'gameSetting',
  sendbirdChat = 'sendbirdChat',
  joinGroup = 'joinGroup',
  deleteAccount = 'deleteAccount',
  blockUserList = 'blockUserList',
  friendsPlay = 'friendsPlay',
  gameDetail = 'gameDetail',
  blockUser = 'blockUser',
  unblockuser = 'unblockUser',
  reportUser = 'reportUser',
  gameRequest = 'gameRequest',
  gameInvite = 'gameInvite',
  forgotPassword = 'forgotPassword',
  ssoForgotPassword = 'ssoForgotPassword',
  contactSupport = 'contactSupport',
  userGroup = 'userGroup',
  pickupGameDetails = 'pickupGameDetails',
  friendsPlayingList = 'friendsPlayingList',
  upcomingGame = 'upcomingGame',
  removePlayer = 'removePlayer',
  editPickupGameDetails = 'editPickupGameDetails',
  createPoolGameDay = 'createPoolGameDay',
  getLocationsByGroupId = 'getLocationsByGroupId',
  getPoolGameDay = 'getPoolGameDay',
  getLeaderBoard = 'getLeaderBoard',
  getMatchesByGroupId = 'getMatchesByGroupId',
  bracketsSlice = 'bracketsSlice',
  cancelMatch = 'cancelMatch',
  patchGameComplete = 'patchGameComplete',
  startOverMatches = 'startOverMatches',
  homeFeedStats = 'homeFeedStats',
  eventsTourney = 'eventsTourney',
  myGroups = 'myGroups',
  nearByGame = 'nearbyGame',
  stateAndCountry = 'stateAndCountry',
  friendList = 'friendList',
  invitedList = 'invitedList',
  inviteManually = 'inviteManually',
  inviteGuest = 'inviteGuest',
  tierGroupList = 'tierGroupList',
  pendingInviteList = 'pendingInviteList',
  pendingRequestList = 'pendingRequestList',
  handleRequest = 'handleRequest',
  removeFriend = 'removeFriend',
  resendInvite = 'resendInvite',
  deletePendingInvite = 'deletePendingInvite',
  friendsCount = 'friendsCount',
  lookupRatings = 'lookupRatings',
  lookupTimezones = 'lookupTimezones',
  ghostModeFriendsRequest = 'ghostModeFriendsRequest',
  connectByFriendsRequest = 'connectByFriendsRequest',
  manualInvite = 'manualInvite',
  tinyUrl = 'tinyUrl',
  gameFilters = 'gameFilters',
  courtsFilters = 'courtsFilters',
  friendsFilters = 'friendsFilters',
  friendsLookingFilters = 'friendsLookingFilters',
  findFriendsFilters = 'findFriendsFilters',
  getNotification = 'getNotification',
  notificationPreference = 'notificationPreference',
  locationService = 'locationService',
  getTierList = 'getTierList',
  getHostedGames = 'getHostedGames',
  addTimeInvite = 'addTimeInvite',
  inviteMembers = 'inviteMembers',
  deleteMember = 'deleteMember',
  getInvitePlayerAndGroup = 'getInvitePlayerAndGroup',
  intiveTier1Slice = 'intiveTier1Slice',
  getFrequentFriendList = 'getFrequentFriendList',
  manualFriendInviteLink = 'manualFriendInviteLink',
  generateMyProfileLink = 'generateMyProfileLink',
  saveNotification = 'saveNotification',
  deleteNotification = 'deleteNotification',
  readNotification = 'readNotification',
  getUnreadNotification = 'getUnreadNotification',
  readAllNotification = 'readAllNotification',
  deleteAllNotification = 'deleteAllNotification',
  putReplaceGameInvite = 'putReplaceGameInvite',
}

export enum GameType {
  SINGLES = 'Single', // game_format_id = 1
  DOUBLES = 'Doubles', // game_format_id = 3
  PRACTICE = 'Practice', // game_format_id = 4
  DRILLS = 'Drills', // game_format_id = 5
  SKINNY_SINGLES = 'Skinny Singles', // removed from beta release, game_format_id = 2
}

export enum GameTypeToShow {
  SINGLES = 'Singles', // game_format_id = 1
  DOUBLES = 'Doubles', // game_format_id = 3
  PRACTICE = 'Practice', // game_format_id = 4
  DRILLS = 'Drills', // game_format_id = 5
  SKINNY_SINGLES = 'Skinny Singles', // removed from beta release, game_format_id = 2
}

export enum PlayerType {
  MENS = "Men's", // players_type_id = 1
  WOMENS = "Women's", // players_type_id = 2
  MIXED = 'Mixed', // players_type_id = 3
  COED = 'Co-ed', // players_type_id = 4
}

export const SkillLevelRange = [
  {
    label: 'Labels.ratings.All_Skills',
    range: RatingRange.all,
    note: '',
    isSelect: false,
  },
  {
    label: 'Labels.ratings.Novice',
    range: RatingRange.novice,
    note: 'Labels.ratings.Novice_Note',
    isSelect: false,
  },
  {
    label: 'Labels.ratings.Intermediate',
    range: RatingRange.intermediate,
    note: 'Labels.ratings.Intermediate_Note',
    isSelect: false,
  },
  {
    label: 'Labels.ratings.Advanced',
    range: RatingRange.advanced,
    note: 'Labels.ratings.Advanced_Note',
    isSelect: false,
  },
  {
    label: 'Labels.ratings.Expert',
    range: RatingRange.expert,
    note: 'Labels.ratings.Expert_Note',
    isSelect: false,
  },
  {
    label: 'Labels.ratings.Pro',
    range: RatingRange.pro,
    note: 'Labels.ratings.Pro_Note',
    isSelect: false,
  },
];

export const ZoneLimit = 20; // Zone limit, zones we need to fetch from getZone API.
export const ExpireLinkInTwoDays = 48 * 60 * 60; // 48 hours in sec
export const MapRadius = SliderValues.DEFAULT;
export const METERS_TO_KILOMETERS = 0.001; // 1 km = 1000 m
export const METERS_TO_MILES = 0.000621371; // 1 mile = 1609.34 m
export const KM_TO_MILES = 0.621371;
export const GOOGLE_PLACE_RADIUS = 6371000;

export const GenderList = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];
export const distanse = [
  'Within 10 miles',
  'Within 20 miles',
  'Within 30 miles',
];
export const SkillLevel = ['Novice', 'Intermediate', 'Experience ', 'Advanced']; // It will be removed if it is not used in the future.
export const PhoneNo = '772 253 0099';

export const InviteOtherOption = {
  label: Labels.gameScreen.inviteOther,
  // id can be added for API
};

export const MsgAdminOption = {
  label: Labels.gameScreen.privateMsgAdmin,
  // id can be added for API
};

export const GameRepeateOptions = [
  {
    label: Labels.gameScreen.Daily,
    // id can be added for API
  },
  {
    label: Labels.gameScreen.Weekdays,
  },
  {
    label: Labels.gameScreen.onWednesday,
  },
  {
    label: Labels.gameScreen.onFirst4Wednesday,
  },
  {
    label: Labels.gameScreen.onSixteenth,
  },
  {
    label: Labels.gameScreen.every2ndWednesday,
  },
];

export const NUMBER_OF_COURTS = {
  MIN: 0,
  MAX: 49,
};
export const Opacity = {
  opacity1: 0.1,
  opacity2: 0.2,
  opacity3: 0.3,
  opacity4: 0.4,
  opacity5: 0.5,
  opacity6: 0.6,
  opacity7: 0.7,
  opacity8: 0.8,
  opacity9: 0.9,
  opacity10: 1.0,
};
export enum ChatEnum {
  game = 'game',
  searchGroup = 'searchGroup',
  leaveGroup = 'leaveGroup',
  members = 'members',
  operator = 'operator',
  ban = 'ban',
  off = 'off',
  round = 'round',
  PrivateChat = 'Private Chat',
  group = 'group',
  joined = 'joined',
  leave_group = 'Leave group',
  court = 'court',
  none = 'none',
  oparator = 'operator',
  games = 'games',
  mute = 'mute',
  unmute = 'unmute',
  default = 'default',
  file = 'file',
}

export enum LoaderSize {
  Large = 'large',
  Small = 'small',
}

export const PaddleSize = 148;

export const BlankPaddle = { isLocked: true };

export enum ProfileEnum {
  share = 'share',
  unfollow = 'unfollow',
  block = 'block',
  report = 'report',
  resendOtp = 'resendOtp',
  sendOtp = 'sendOtp',
  blockList = 'Blocked accounts',
  unfriend = 'Unfriend',
  manageNotifications = 'Manage notifications',
  viewProfile = 'view profile',
}

export const PBGO_TOKEN_VALUE = '1414e10c-b5d2-4395-87c8-176b8132af18';
export const GenderPrefix = {
  Male: 'M',
  Female: 'F',
  Other: 'O',
};

export const GenderFromPrefix = {
  M: 'Male',
  F: 'Female',
  O: 'Other',
};

export const TimeInSeconds = {
  TIME_1000: 1000,
};

export const CountInt = {
  countMinus10: -10,
  countMinus1: -1,
  countMinus3: -3,
  count0: 0,
  count1: 1,
  count1Point3: 1.3,
  count2: 2,
  count3: 3,
  count4: 4,
  count5: 5,
  count6: 6,
  count7: 7,
  count8: 8,
  count9: 9,
  count10: 10,
  count11: 11,
  count15: 15,
  count16: 16,
  count24: 24,
  count25: 25,
  count28: 28,
  count48: 48,
  count50: 50,
  count60: 60,
  count80: 80,
  count91: 91,
  count100: 100,
  count133: 133,
  count145: 145,
  count200: 200,
  count300: 300,
  count999: 999,
  count20: 20,
  count99: 99,
};

export const CountString = {
  count0: '0',
  count1: '1',
  count2: '2',
  count3: '3',
  count4: '4',
  count5: '5',
  count6: '6',
  count24: '24',
  count72: '72',
};

export const OpenEmailLink = {
  gmailApp: 'mailto:',
  gmailUrl: 'https://mail.google.com/',
  outlookApp: 'ms-outlook:',
  outlookUrl: 'https://outlook.live.com/',
};
export const Timeout = {
  timeout0: 0,
  timeout50: 50,
  timeout100: 100,
  timeout200: 200,
  timeout300: 300,
  timeout150: 150,
  timeoutHalfSec: 500,
  timeout600: 600,
  Timeout700: 700,
  timeout1Sec: 1000,
  timeout1point5Sec: 1500,
  timeout2Sec: 2000,
  timeout3Sec: 3000,
  timeout4Sec: 4000,
  timeout5Sec: 5000,
  timeout10Sec: 10000,
};

export const PointValue = {
  point05: 0.05,
  point1: 0.1,
  point2: 0.2,
  point3: 0.3,
  point4: 0.4,
  point5: 0.5,
  point8: 0.8,
  point9: 0.9,
  point2_5: 2.5,
  point11_5: 11.5,
};
export enum UnitOfTime {
  day = 'day',
  time = 'time',
}
export const ActionType = {
  LOGOUT: 'LOGOUT',
};

export const Elevation = {
  elevation1: 1,
  elevation2: 2,
  elevation3: 3,
  elevation4: 4,
  elevation5: 5,
  elevation6: 6,
  elevation8: 8,
};

export const Radius = {
  radius1: 1,
  radius2: 2,
  radius3: 3,
  radius4: 4,
  radius5: 5,
  radius10: 10,
  radius15: 15,
  radius20: 20,
  radius30: 30,
};

export const zIndex = {
  zIndex1: 1,
  zIndex2: 2,
  zIndex3: 3,
  zIndex4: 4,
  zIndex5: 5,
  zIndex10: 10,
  zIndex1000: 1000,
};

export enum PickerDisplayEnum {
  default = 'default',
  compact = 'compact',
  inline = 'inline',
  spinner = 'spinner',
  clock = 'clock',
}

export enum PickerModeEnum {
  date = 'date',
  time = 'time',
}

export enum PickerTimeIntervalEnum {
  interval10 = 10,
  interval15 = 15,
}
export enum TimePickerButtonEnum {
  dismissed = 'dismissed',
  set = 'set',
  neutralButtonPressed = 'neutralButtonPressed',
}

export const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;
export const MILLISECONDS_PER_Minute = 60 * 1000;

export const HOME_CARD_WIDTH = windowWidth * 0.7;
export const HOME_CARD_FULL_WIDTH = windowWidth - 2 * Spacing.medium4;

export enum ToastEnumType {
  success = 'success',
  error = 'error',
  info = 'info',
  warning = 'warning',
  modal = 'modal',
  notice = 'notice',
  empty = 'empty',
  appUpdate = 'appUpdate',
}

export const HitSlop = {
  hitSlop30: 30,
  hitSlop50: 50,
};

export enum Flex {
  flex0 = 0,
  flexPoint1 = 0.1,
  flexPoint2 = 0.2,
  flexPoint3 = 0.3,
  flexPoint4 = 0.5,
  flexPoint5 = 0.5,
  flexPoint6 = 0.6,
  flexPoint7 = 0.7,
  flexPoint8 = 0.8,
  flexPoint9 = 0.9,
  flex1 = 1,
  flex2 = 2,
  flex3 = 3,
  flex10 = 10,
}

export const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export enum pickupGameViewType {
  upcomingGames = 'upcoming-games',
  myGames = 'my-games',
  myGamesPast = 'my-games-past',
}

export const letterCount = {
  one: 'one',
  two: 'two',
  three: 'three',
  four: 'four',
  five: 'five',
};

export const PAYWALL_OFFERINGS = {
  ADD_COURT: 'Add Court',
  PRIVATE_PICKUP_GAMES: 'Private Pickup Games',
  CHAT: 'Chat',
  FRIENDS_PUBLIC_OPTION: 'Friends Public Option',
  GHOST_MODE: 'Ghost Mode',
  PLAYOFFS: 'Playoffs',
  MORE_PRIVATE_GROUPS: 'More Private Groups',
  BANNER_ADS: 'Banner Ads',
  PICKUP_GAMES_MIN_PLAYERS: 'Pickup Game Min Players',
  RECURRING_GAME_DAY: 'Recurring Game Day',
  SEARCH_DISTANCE: 'Search Distance',
  DEFAULT: 'Default',
  SHOW_PUBLIC: 'Show Public',
};

export const pickupGameTabs = {
  matches: 'matches',
  pools: 'pools',
  invite: 'invite',
  players: 'players',
  courts: 'courts',
  final: 'final',
  stats: 'stats',
};

export const SubscriptionType = {
  MONTHLY: 'MONTHLY',
  ANNUAL: 'ANNUAL',
  YEARLY: 'Yearly',
  MONTHLY_SMALL: 'Monthly',
};

export const NotificationEvents = {
  REGISTERED: 'registered',
  NOTIFICATION: 'notification',
  UNSUBSCRIBE: 'Unsubscribe',
  SUBSCRIBE: 'Subscribe',
};

export const ErrorProfileAccess =
  'this profile you are trying to view has requested to not be seen';
export const RecordNotFound = 'record not found';

export const AdFullWidthWithPadding = windowWidth - 2 * Spacing.medium4;
export const NewsAdZoneId = 962494; // TODO: Will change to 708488, NO_ADS as of now.
export const NewsAdDimention = {
  width: 320,
  height: 50,
};
export const HomeAdZoneId = 679331;
export const HomeAdDimention = {
  width: 300,
  height: 250, // Todo: Need to confirm with Jason
};

export const ONLY_NUMBER_REGEX = /[^0-9]/g;
