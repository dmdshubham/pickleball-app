import {
  Alert,
  Linking,
  Platform,
  PixelRatio,
  PermissionsAndroid,
  UIManager,
  LayoutAnimation,
} from 'react-native';
import moment, { Moment } from 'moment';
import Geolocation from '@react-native-community/geolocation';
import Config from 'react-native-config';
import type { GroupChannel } from '@sendbird/chat/groupChannel';
import axios from 'axios';
import {
  BracketFormatEnum,
  CalendarGameType,
  LocationDeltas,
  SearchLocationFilter,
  SignEnum,
  TypeOfKeyEnum,
  UserPlayingStatus,
} from '@enums/ENUM';
import formats, { DATE_FORMATS, TIME_FORMAT } from '@constants/formats';
import { ApiKeys, Buttons, Labels } from '@constants/labels';
import filePath from '@constants/path';
import { isAndroid, isiOS } from '@constants/platform';
import { LANGUAGE_CODE } from '@constants/languageCode';
import { ValidationProps } from '@screens/HomeFeed/YourProfile/types';
import {
  Color,
  Dimension,
  GameType,
  windowHeight,
  windowWidth,
  DateFormat,
  METERS_TO_MILES,
  KM_TO_MILES,
  METERS_TO_KILOMETERS,
  CountInt,
  CountString,
  ToastEnumType,
  Durations,
  TimeInSeconds,
  AdFullWidthWithPadding,
} from '@constants/common';
import {
  AlertBoxProps,
  CalendarDateEvents,
  Court,
  GeoAddressComponentType,
  JWTAccessTokenPayload,
  JWTIdTokenPayload,
  JWTPayload,
} from '../types/common';
import { Days } from '../data/days';
import { DummyUserImage } from '../data/DummyDataList';
import * as Localize from 'react-native-localize';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import DeviceInfo from 'react-native-device-info';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
  OPEN_LOCATION_SETTINGS_ANDROID,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ShowGlobalToast } from './toastProvider';
import { DropdownItemProps } from '@components/CustomDropdown/Types';
import tzLookup from 'tz-lookup';
import {
  OptOutBodyDataType,
  PoolPlayerType,
} from '@screens/BracketBuilder/BracketPools/types';
import { isEmailValid } from './authUtils';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';

if (isAndroid) {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const guidelineBaseWidth = 360;
const guidelineBaseHeight = 812;
const deviceTimeZone = moment?.tz?.guess() ?? '';

export const dayAbbreviations = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

export const eventsDropdownOptions: DropdownItemProps[] = [
  {
    id: CountString.count1,
    label: 'Tournaments near me',
    subtitle: 'Within 200 miles radius',
  },
  {
    id: CountString.count2,
    label: 'Ladder Leagues near me',
    subtitle: 'Within 200 miles radius',
  },
  {
    id: CountString.count3,
    label: 'Team Leagues near me',
    subtitle: 'Within 200 miles radius',
  },
];

export const calculatePasswordStrength = (password: string) => {
  let strength = 0;
  if (password.length > 5) {
    strength += 1;
  }
  if (/[A-Z]/.test(password)) {
    strength += 1;
  }
  if (/[0-9]/.test(password)) {
    strength += 1;
  }
  if (/[a-z]/.test(password)) {
    strength += 1;
  }
  if (/[\W_]/.test(password)) {
    strength += 1;
  }
  return strength;
};

export const calculateRadiusInMeter = (radius: number) =>
  Math.round(radius * 1609.34); // 1 mile = 1609.34 mtrs

export const convertMeterToKM = (meter: number) => (meter / 1000).toFixed(2); // 1 km = 1000 mtrs

const getFormattedTimeZone = (latitude: number, longitude: number): string => {
  const timeZone = tzLookup(latitude, longitude);
  return moment.tz(timeZone).format('zz'); // Example: "IST"
};

export const getCurrentPosition = async () => {
  return new Promise<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  }>((resolve, reject) => {
    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;
        const timeZone = getFormattedTimeZone(latitude, longitude);
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: LocationDeltas.LATITUDE_DELTA,
          longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
          timeZone,
        };
        resolve(location);
      },
      error => reject(error),
      { enableHighAccuracy: true },
    );
  });
};

export const isWithinOpenHours = openHours => {
  const daysOfWeek = Days.map(item => item.day);
  const now = new Date();
  const currentDay = daysOfWeek[now.getDay()]?.toLowerCase();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const [start, end] = openHours[currentDay].split(' - ').map(time => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  });

  return currentTime >= start && currentTime <= end;
};

export function createNumberList(num: number) {
  return new Array(num)
    .fill(0)
    .map((_, index) => (index < 10 ? `0${index}` : `${index}`));
}

export const convertTo12HourFormat = (time: string) => {
  const [startTime, endTime] = time.split(' - ');

  const startTimeFormatted = moment(startTime, 'HH:mm').format('h:mm A');
  const endTimeFormatted = moment(endTime, 'HH:mm').format('h:mm A');

  return `${startTimeFormatted} - ${endTimeFormatted}`;
};
export const convertSingleTimeTo12HourFormat = (time: string): string => {
  if (!time) {
    return 'Select';
  }
  const [hour, minute] = time.split(':').map(Number);
  const period = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute.toString().padStart(2, '0')} ${period}`;
};

export const profilePicUtil = path => {
  const uploadImgParams = new FormData();
  uploadImgParams.append(ApiKeys.FILE, {
    uri: isiOS ? path?.replace(filePath.FILE, '') : path,
    type: formats.IMAGE_JPEG,
    name: 'image.jpg',
  });
  return uploadImgParams;
};

export const getCourtAvailabilityMessage = (court: Court) => {
  const currentDay = getCurrentDay();
  const availability = court.courts_availabilities?.find(
    availability =>
      availability?.day?.toLowerCase() === currentDay?.toLowerCase(),
  );

  if (availability) {
    return `${Labels.common.Open_Until} ${formatTime(availability.end_time)}`;
  }

  return '';
};

export const getCurrentDay = () => {
  return new Date()
    .toLocaleDateString(LANGUAGE_CODE.EN_US, { weekday: DATE_FORMATS.LONG })
    .toLowerCase();
};

export const formatTime = (timeString: string) => {
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(hours, minutes);
  return date.toLocaleTimeString(LANGUAGE_CODE.EN_US, {
    hour: TIME_FORMAT.NUMERIC,
    minute: TIME_FORMAT.NUMERIC,
  });
};

/** this is to calculate the distance between two different points i.e. current location and court location in our case */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) => {
  const toRadians = (degree: number) => degree * (Math.PI / 180);
  const R = 6371; // Radius of the Earth in kilometers

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers
  return distance.toFixed(2); // Returning the distance rounded to two decimal places
};
export const checkValidField = ({
  emailVal,
  setEmailError,
  firstNameVal,
  setFirstNameError,
  lastNameVal,
  setLastNameError,
  phoneVal,
  setPhoneError,
  genderVal,
  setGenderError,
  birthdateVal,
  setBirthdateError,
  timezoneVal,
  setTimezoneError,
  countyVal,
  setCountyError,
  stateVal,
  setStateError,
  zipVal,
  setZipError,
  selfRatingVal,
  setselfRatingError,
  updateUserDetails,
  age,
}: ValidationProps) => {
  const completeAllFields = () => {
    ShowGlobalToast(
      'InputFieldError.ENTER_ALL_REQUIRED_FIELDS',
      ToastEnumType.error,
      TimeInSeconds.TIME_1000,
      ToastEnumType.modal,
    );
  };

  const checkField = (
    condition: boolean,
    setError: (msg: string) => void,
    message: string,
  ) => {
    if (condition) {
      setError(message);
      completeAllFields();
      return true;
    }
    return false;
  };

  if (
    checkField(
      emailVal?.trim() === '',
      setEmailError,
      'InputFieldError.EMPTY_EMAIL_ERROR',
    ) ||
    checkField(
      !isEmailValid(emailVal),
      setEmailError,
      'InputFieldError.VALID_EMAIL',
    ) ||
    checkField(
      firstNameVal?.trim() === '',
      setFirstNameError,
      'InputFieldError.EMPTY_NAME',
    ) ||
    checkField(
      firstNameVal?.length < CountInt.count3,
      setFirstNameError,
      'InputFieldError.VALID_FIRST_NAME',
    ) ||
    checkField(
      lastNameVal?.trim() === '',
      setLastNameError,
      'InputFieldError.EMPTY_SURNAME',
    ) ||
    checkField(
      lastNameVal?.length < CountInt.count3,
      setLastNameError,
      'InputFieldError.VALID_LAST_NAME',
    ) ||
    checkField(
      phoneVal?.trim() === '',
      setPhoneError,
      'InputFieldError.EMPTY_PHONE_ERROR',
    ) ||
    checkField(
      genderVal?.trim() === '',
      setGenderError,
      'InputFieldError.EMPTY_GENDER_ERROR',
    ) ||
    checkField(
      birthdateVal?.trim() === '',
      setBirthdateError,
      'InputFieldError.EMPTY_BIRTHDAY_ERROR',
    ) ||
    checkField(
      timezoneVal?.trim() === '',
      setTimezoneError,
      'InputFieldError.EMPTY_TIMEZONE_ERROR',
    ) ||
    checkField(
      countyVal?.trim() === '',
      setCountyError,
      'InputFieldError.EMPTY_COUNTRY_ERROR',
    ) ||
    checkField(
      stateVal?.trim() === '',
      setStateError,
      'InputFieldError.EMPTY_STATE_ERROR',
    ) ||
    checkField(
      zipVal?.trim() === '',
      setZipError,
      'InputFieldError.EMPTY_ZIP_ERROR',
    ) ||
    checkField(
      selfRatingVal?.trim() === '',
      setselfRatingError,
      'InputFieldError.EMPTY_SELF_RATING',
    ) ||
    checkField(age < 17, setBirthdateError, 'Labels.common.ageValidation')
  ) {
    return;
  }

  updateUserDetails();
};

export const alertBox = ({
  title,
  message,
  cancel,
  onOkClick,
}: AlertBoxProps) => {
  if (cancel) {
    return Alert.alert(title, message, [
      { text: Buttons.OK, onPress: onOkClick },
      { text: Buttons.CANCEL },
    ]);
  } else {
    return Alert.alert(title, message, [
      { text: Buttons.OK, onPress: onOkClick },
    ]);
  }
};

// returns the background color for game card header with respect to gameType
export const getGameBgColor = (gameType: string) => {
  switch (gameType) {
    case GameType.SINGLES:
      return Color.skyBlue;
    case GameType.DOUBLES:
      return Color.iris;
    case GameType.PRACTICE:
      return Color.pink;
    case GameType.DRILLS:
      return Color.americanOrange;
    default:
      return Color.skyBlue;
  }
};

export const getUserStatusColor = (
  availabilityText: string | undefined,
  theme?: typeof DarkTheme | typeof LightTheme,
) => {
  switch (availabilityText) {
    case 'Labels.setStatus.LookingToPlay':
      return Color.americanOrange;
    case 'Labels.setStatus.OnTheCourts':
      return theme ? theme.colors.primary : Color.arcticLime;
    case 'Labels.setStatus.Resting':
      return Color.statusRed;
    default:
      return Color.white;
  }
};

export const getStatusNameById = (playingStatusId: number) => {
  switch (playingStatusId) {
    case UserPlayingStatus.ON_THE_COURT:
      return 'Labels.setStatus.OnTheCourts';
    case UserPlayingStatus.WANT_TO_PLAY:
      return 'Labels.setStatus.LookingToPlay';
    case UserPlayingStatus.RESTING:
      return 'Labels.setStatus.Resting';
    default:
      return null;
  }
};

// Format the date object to specific format
export const formatDate = (
  dateObj: string | number,
  dateFormat: string = DATE_FORMATS.MMMDDYYYY,
) => {
  const dateString = moment.utc(dateObj).format(dateFormat);
  return dateString;
};

export const timeAgo = (dateString: string) => {
  const givenDate = new Date(dateString);
  const now = new Date();
  const diffMs = now - givenDate; // Difference in milliseconds
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24)); // Convert to days
  if (diffDays > 1) {
    if (diffDays > 30) {
      return `${Math.floor(diffDays / 30)} months ago`;
    }
    return `${diffDays} days ago`;
  } else {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60)); // Convert to hours
    if (diffHours < 1) {
      return 'Labels.homeFeed.LessThanHour';
    }
    return `${diffHours} hours ago`;
  }
};

export function timeAgoShort(seconds: number) {
  const days = Math.floor(seconds / (60 * 60 * 24));

  if (days <= 1) {
    return '1 day';
  }

  const years = Math.floor(days / 365);
  const remainingDaysAfterYears = days % 365;
  const months = Math.floor(remainingDaysAfterYears / 30);
  const remainingDays = remainingDaysAfterYears % 30;

  if (years >= 1) {
    return `${years} ${years > 1 ? 'yrs' : 'yr'} ${months} ${months > 1 ? 'mths' : 'mth'} ${
      remainingDays
        ? `${remainingDays} ${remainingDays > 1 ? 'dys' : 'day'}`
        : ''
    }`.trim();
  } else if (months >= 1) {
    return `${months} ${months > 1 ? 'mths' : 'mth'} ${
      remainingDays
        ? `${remainingDays} ${remainingDays > 1 ? 'dys' : 'day'}`
        : ''
    }`.trim();
  } else {
    return `${days} ${days > 1 ? 'dys' : 'day'}`;
  }
}
export const convertSeconds = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours <= 0) {
    return `${minutes} minutes ${seconds} seconds`;
  }
  if (minutes <= 0) {
    return `${hours} hours ${seconds} seconds`;
  }
  if (seconds <= 0) {
    return `${hours} hours ${minutes} minutes`;
  }

  return `${hours} hours ${minutes} minutes ${seconds} seconds`;
};

// Returns full url of Assets, assetId can be a CMS ID
export const getAssetsFullUrl = (assetId?: string) => {
  if (assetId) {
    if (assetId.includes('https://')) {
      // Full Image URL
      return assetId;
    }
    if (assetId.includes('/')) {
      const imageId = assetId.split('/').pop();
      return Config.ASSET_BASE_URL + '/' + (imageId ?? '');
    }
    return Config.ASSET_BASE_URL + '/' + assetId;
  }
  return DummyUserImage;
};

export const getImagesArrayFromStr = (images: string) => {
  if (images) {
    return images.split('|');
  }
  return [];
};

export const getMonthDays = (date: Moment): Moment[] => {
  const startOfMonth = moment(date).startOf(CalendarGameType.MONTH);
  const endOfMonth = moment(date).endOf(CalendarGameType.MONTH);
  const days = [];
  for (
    let day = moment(startOfMonth);
    day?.isSameOrBefore(endOfMonth);
    day?.add(1, CalendarGameType.DAYS)
  ) {
    days.push(moment(day));
  }
  return days;
};

export const getDaysInWeek = (date: Moment): Moment[] => {
  const startOfWeek = moment(date).startOf(CalendarGameType.WEEK);
  const daysInWeek = [];
  for (let i = 0; i < 7; i++) {
    daysInWeek.push(moment(startOfWeek).add(i, CalendarGameType.DAYS));
  }

  return daysInWeek;
};

export const pushCalendarEventsToDates = (
  dateArray: Moment[],
  eventData: CalendarDateEvents[],
) => {
  const maxDate = moment()
    .add(1, CalendarGameType.MONTH)
    .endOf(CalendarGameType.MONTH);

  return dateArray
    .filter((dateTime: Moment) =>
      dateTime.isSameOrBefore(maxDate, CalendarGameType.DAY),
    )
    .map((dateTime: Moment) => {
      const formattedDate = dateTime.format(DateFormat.YYYY_MM_DD);
      const event = eventData.find(e => e.date === formattedDate);
      return {
        date: formattedDate,
        games: event ? event.games : [],
      };
    });
};

export const horizontalScale = (size: number) =>
  (windowWidth / guidelineBaseWidth) * size;
export const verticalScale = (size: number) =>
  (windowHeight / guidelineBaseHeight) * size;

export const openMap = (lat: number, long: number, addr: string) => {
  const url = Platform.select({
    ios: `maps://?q=${addr}&ll=${lat},${long}`,
    android: `geo:${lat},${long}?q=${addr}`,
  });

  Linking.canOpenURL(url)
    .then(supported => {
      if (!supported) {
        return "Can't handle url: " + url;
      } else {
        return Linking.openURL(url);
      }
    })
    .catch(err => console.error('An error occurred', err));
};

export const getShortDay = (day: string) => {
  return day.slice(0, 3).toUpperCase();
};

export const sortItems = (list, selectedCourts) => {
  return list.sort((a, b) => {
    const isASelected = selectedCourts.some(
      court => court.court_id === a.court_id,
    );
    const isBSelected = selectedCourts.some(
      court => court.court_id === b.court_id,
    );
    return isBSelected - isASelected;
  });
};

// Base width and height to scale from (based on a standard design size, like iPhone 11 Pro - 375x812)
const BASE_WIDTH = Dimension.dimension350;
const BASE_HEIGHT = Dimension.dimension680;

// Function to normalize width
export const rw = (width: number) => {
  return (width / BASE_WIDTH) * windowWidth;
};

// Function to normalize height
export const rh = (height: number) => {
  return (height / BASE_HEIGHT) * windowHeight;
};

// Function to normalize font size based on width and pixel density
export const rf = (fontSize: number) => {
  const scale = windowWidth / BASE_WIDTH;
  const newSize = fontSize * scale;
  const fs = isiOS
    ? Math.round(PixelRatio.roundToNearestPixel(newSize))
    : Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  return fs;
};

export const leaveFromGroup = (channel, sdk) => {
  channel
    .leave()
    .then(() => sdk.clearCachedMessages([channel.url]).catch(NOOP));
};

export const formatPhoneNumber = (input: string): string => {
  const cleaned = input.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{1,4})(\d{1,3})(\d{3})(\d{4})$/);
  if (match) {
    const countryCode = match[1];
    const areaCode = match[2];
    const firstPart = match[3];
    const secondPart = match[4];
    return `+${countryCode} ${areaCode} ${firstPart} ${secondPart}`;
  }
  return input;
};

export const regex = {
  skillInput:
    /^(0\.[1-9]|[1-7](\.\d{0,2})?|8(\.0{0,2})?|[1-7](\.[0-9]{1,2})?)$/,
  skillReplace: /[^0-9.]/g,
  onlyNumber: /[^0-9]/g,
  removeSpaces: /\s+/g,
  formatContact: /[\s()\-]/g,
};
export const isValidUrl = (url: string) => {
  const urlPattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;
  const isValidUrl = urlPattern.test(url);
  return isValidUrl;
};

// Add decimal to number, fixed 1 digit after decimal
export const insertDecimal = (num: number) => {
  if (num) {
    return num?.toFixed(1);
  }
  return '0.0';
};

// Function to format date to hh:mm AM/PM
export function formatTimeInHhMm(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    // Handle invalid date scenario
    return '';
  }
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  }).format(date);
}

// Extract and format start and end times
export function getFormattedTimes(data: {
  start_date: string;
  end_date: string;
}) {
  return {
    start_time: formatTimeInHhMm(data.start_date),
    end_time: formatTimeInHhMm(data.end_date),
  };
}

// based on iphone 5s's scale
const scale = windowWidth / 400;

export function normalizeSize(size: number) {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
}

function convertMeters(valueInMeters: number, countryCode: string): string {
  const countriesUsingMiles = ['US', 'GB', 'LR', 'MM'];
  const usesMiles = countriesUsingMiles.includes(countryCode);

  if (usesMiles) {
    const valueInMiles = valueInMeters * METERS_TO_MILES;
    return `${valueInMiles.toFixed(2)} miles`;
  } else {
    const valueInKilometers = valueInMeters * METERS_TO_KILOMETERS;
    return `${valueInKilometers.toFixed(2)} km`;
  }
}

function convertKM(valueInKM: number, countryCode: string): string {
  const countriesUsingMiles = ['US', 'GB', 'LR', 'MM'];
  const usesMiles = countriesUsingMiles.includes(countryCode);

  if (usesMiles) {
    const valueInMiles = valueInKM * KM_TO_MILES;
    return `${valueInMiles.toFixed(2)} miles`;
  } else {
    return `${valueInKM.toFixed(2)} km`;
  }
}

export function getConvertedDistance(meters: number): string {
  try {
    // Get the user's country code synchronously
    const countryCode = Localize.getCountry(); // No async needed
    return convertMeters(meters, countryCode);
  } catch (error) {
    // Default to kilometers
    return `${(meters * 0.001).toFixed(2)} km`;
  }
}

export function getConvertedKmToMiles(km: number): string {
  try {
    // Get the user's country code synchronously
    const countryCode = Localize.getCountry();
    return convertKM(km, countryCode);
  } catch (error) {
    // Default to kilometers
    return `${km} km`;
  }
}

export const getChannelName = (
  channel: GroupChannel | undefined,
  currentUserId?: string,
) => {
  const members = channel?.members.filter(
    member => member?.userId !== currentUserId,
  );
  return members && members?.length > 0 ? members[0]?.nickname : 'Private Chat';
};

export const getPrivetChatUserId = (
  channel: GroupChannel | undefined,
  currentUserId?: string,
) => {
  const members = channel?.members.filter(
    member => member?.userId !== currentUserId,
  );
  return members && members?.length > 0 ? members[0]?.userId : 'Private Chat';
};

export const getChannelMetadata = (
  channel: GroupChannel | undefined,
  currentUserId?: string,
) => {
  const members = channel?.members.filter(
    member => member?.userId !== currentUserId,
  );
  return members && members?.length > 0 ? members[0]?.metaData : 'Private Chat';
};

export const getChannelProfileUrl = (
  channel: GroupChannel | undefined,
  currentUserId?: string,
) => {
  const members = channel?.members.filter(
    member => member?.userId !== currentUserId,
  );
  return members && members?.length > 0 ? members[0]?.plainProfileUrl : '';
};

export const calculateDeltas = (
  radius: number,
  latitude: number,
  zoomFactor: number,
) => {
  const milesToLatitudeDeltaFactor = 1 / 69; // 1 degree latitude = 69 miles
  const milesToLongitudeDeltaFactor =
    1 / (69 * Math.cos((latitude * Math.PI) / 180)); // Adjust for latitude

  const latitudeDelta = milesToLatitudeDeltaFactor * radius * zoomFactor;
  const longitudeDelta = milesToLongitudeDeltaFactor * radius * zoomFactor;
  return { latitudeDelta, longitudeDelta };
};

export const checkIsLoginUser = (id: string) => {
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  if (userData?.uuid?.toLowerCase() === id?.toLowerCase()) {
    return true;
  } else {
    return false;
  }
};

// this function is just to get location details based on lat long
export const getGeocodeFromLatLng = async (
  latitude: number,
  longitude: number,
) => {
  const GOOGLE_API_KEY = Config.GOOOGLE_KEY;
  const url = `${API_ENDPOINTS.GOOGLE_API}=${latitude},${longitude}&key=${GOOGLE_API_KEY}`;

  const response = await axios.get(url);
  if (response.data && response.data.results.length > 0) {
    const result = response.data.results[0];
    return {
      address: result.formatted_address,
      city: result.address_components.find((c: GeoAddressComponentType) =>
        c.types.includes(SearchLocationFilter.LOCALITY),
      )?.long_name,
      zip: result.address_components.find((c: GeoAddressComponentType) =>
        c.types.includes(SearchLocationFilter.POSTAL_CODE),
      )?.long_name,
      country: result.address_components.find((c: GeoAddressComponentType) =>
        c.types.includes(SearchLocationFilter.COUNTRY),
      )?.long_name,
      state: result.address_components.find((c: GeoAddressComponentType) =>
        c.types.includes(SearchLocationFilter.STATE),
      )?.long_name,
    };
  }
};

export const openDialer = async (phoneNumber: string) => {
  const formattedPhoneNumber = phoneNumber.replace(/\s+/g, '');
  const url = `tel:${formattedPhoneNumber}`;
  try {
    if (isAndroid) {
      const hasPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CALL_PHONE,
      );
      if (hasPermission === PermissionsAndroid.RESULTS.GRANTED) {
        await Linking.openURL(url);
        return;
      }
    } else {
      Linking.canOpenURL(url)
        .then(supported => {
          if (supported) {
            Linking.openURL(url);
          }
        })
        .catch(() => {});
    }
  } catch (error) {
    sentryCaptureException(error, sentryEvents.PHONE_DIALER);
  }
};

export const openGpsSettings = async () => {
  if (isiOS) {
    await Linking.openURL(OPEN_LOCATION_SETTINGS);
  } else {
    await Linking.sendIntent(OPEN_LOCATION_SETTINGS_ANDROID);
  }
};

export const openAppPermissionSettings = async () => {
  if (isiOS) {
    await Linking.openURL(OPEN_APP_SETTINGS);
  } else {
    await openSettings();
  }
};

export const handleGoToSetting = async () => {
  try {
    const enabled = await DeviceInfo.isLocationEnabled();

    if (enabled) {
      openAppPermissionSettings();
    } else {
      openGpsSettings();
    }
  } catch (error) {
    sentryCaptureException(error, sentryEvents.GPS_ON_OFF);
  }
};

export const foramtDateToTime = (time: string) => {
  return moment.utc(time).format(DateFormat.HH_MM_A);
};

export const showLayoutAnimation = () => {
  LayoutAnimation.configureNext(
    LayoutAnimation.create(200, 'easeInEaseOut', 'opacity'),
  );
};

export const getDateData = (dateObj: string) => {
  const momentDate = moment(dateObj);
  return {
    year: momentDate.year(),
    month: momentDate.month() + CountInt.count1,
    day: momentDate.date(),
    timestamp: momentDate.valueOf(),
    dateString: moment.utc(momentDate).format(DATE_FORMATS.YYYYMMDD),
    hour: momentDate.utc().hour(),
    minute:
      momentDate.utc().minute() < CountInt.count10
        ? `0${momentDate.utc().minute()}`
        : momentDate.utc().minute(),
    isObjFormat: true,
    date: momentDate,
  };
};
export const truncateText = (text: string, limit: number) =>
  text.length > limit ? `${text.substring(0, limit)}...` : text;

export const formatTimeInHHMM = (time: string) => {
  if (!time) {
    return 'Not Set';
  }
  const date = new Date(time);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

export const isTimeSame = (date1, date2) => {
  if (date1 && date2) {
    const momentDate1 = moment(date1);
    const momentDate2 = moment(date2);
    if (momentDate1.isSame(momentDate2, 'minute')) {
      return true;
    } else {
      return false;
    }
  } else {
    return date1 === null || date2 === null;
  }
};

export const formatNumber = (phoneNumber: string | undefined) => {
  const phoneStr = String(phoneNumber);
  const lastFourDigits = phoneStr.slice(-4);
  return `*** *** ${lastFourDigits}`;
};

export function formatPhoneNumberWithCountryCode(
  countryCode: string,
  phoneNumber: string,
): string {
  const cleanedNumber = phoneNumber.replace(/\D/g, '');

  if (countryCode === '+1') {
    if (cleanedNumber.length !== 10) {
      ShowGlobalToast(
        'Invalid US mobile number: must be 10 digits.',
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
    }
    return `+1 (${cleanedNumber.slice(0, 3)}) ${cleanedNumber.slice(
      3,
      6,
    )}-${cleanedNumber.slice(6)}`;
  } else {
    return `${countryCode}${cleanedNumber}`;
  }
}

export const cleanAddress = (formattedAddress: string) => {
  // this will remove leading commas and whitespace
  let cleanedAddress = formattedAddress.replace(/^[,\s]+/, '');

  // this will remove Plus Codes : "3JHW+J9"
  cleanedAddress = cleanedAddress.replace(/\b[A-Z0-9]{3,7}\+\w+\b\s*,?/g, '');

  // Return the cleaned address, trimming extra spaces if any
  return cleanedAddress.trim();
};

export const isTodayOrTomorrow = (dateString: string) => {
  const inputDate = moment.utc(dateString); // Parse the date as UTC
  const today = moment.utc(); // Get today's date in UTC
  const tomorrow = moment.utc().add(1, 'day'); // Get tomorrow's date in UTC

  if (inputDate.isSame(today, 'day')) {
    return 'Labels.gameScreen.today';
  } else if (inputDate.isSame(tomorrow, 'day')) {
    return 'Labels.gameScreen.tomorrow';
  } else {
    return inputDate.format('DD.MM.YYYY'); // Format in DD.MM.YYYY
  }
};
export const getTimeInAmPmFormat = (dateString: string) => {
  return moment.utc(dateString).format('h:mm A');
};
export const getTimeFormat = (dateString: string) => {
  return moment(dateString).format('h:mm A');
};

export const getTimeDifferenceFromUTC = () => {
  const localTime = moment();
  const offsetMinutes = localTime.utcOffset();

  const hours = Math.abs(Math.floor(offsetMinutes / CountInt.count60));
  const minutes = Math.abs(offsetMinutes % CountInt.count60);
  const sign =
    offsetMinutes >= CountInt.count0 ? SignEnum.plus : SignEnum.minus;
  return { hours, minutes, sign };
};

export const formatPlayerName = (
  playerName: string,
  isDoubleGame: boolean,
): string => {
  if (playerName?.includes(TypeOfKeyEnum.null)) {
    return '';
  }
  if (isDoubleGame) {
    const [firstName, lastName] = playerName?.split(' ');
    return `${firstName?.charAt(0).toUpperCase()}. ${lastName}`;
  } else {
    return playerName?.replace(' ', '\n');
  }
};

export const getPickupGameFormat = (formatId?: number) => {
  switch (formatId) {
    case 1:
      return BracketFormatEnum.SCRAMBLE;
    case 2:
      return BracketFormatEnum.ROUND_ROBIN;
    case 3:
      return BracketFormatEnum.KING_OF_THE_COURT;
    case 4:
      return BracketFormatEnum.DUPR_RATING_SESSION;
    default:
      return BracketFormatEnum.SCRAMBLE;
  }
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return Labels.common.goodMorning;
  }
  if (hour < 18) {
    return Labels.common.goodAfternoon;
  }
  return Labels.common.goodEvening;
};

export const formatDateTimeWithPipe = (dateTime: string) => {
  const localTime = moment(dateTime).local();
  const formattedDate = localTime.format(DateFormat.D_MMMMM);
  const formattedTime = localTime.format(DateFormat.H_MM_A_Z);
  return `${formattedDate} | ${formattedTime}`;
};

export function decodeJWTPayload(
  idToken: string,
  accessToken: string,
): JWTPayload | null {
  function extractData(token: string) {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT token format');
    }
    return atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
  }
  try {
    return {
      idToken: JSON.parse(extractData(idToken)) as JWTIdTokenPayload,
      accessToken: JSON.parse(
        extractData(accessToken),
      ) as JWTAccessTokenPayload,
    };
  } catch (error) {
    console.error('Failed to decode JWT payload:', error);
    return null;
  }
}

export const fixUserDuprRating = (
  rating: number | string | undefined | null,
) => {
  const numRating = Number(rating);
  if (
    rating === undefined ||
    rating === null ||
    rating === '' ||
    isNaN(numRating) ||
    numRating === CountInt.count0
  ) {
    return Labels.myAccount.noRatingInShort;
  }
  return numRating.toFixed(CountInt.count3);
};

export const showUserRatings = (
  ratingDoubles: any,
  ratingSingles: any,
  ratingSkinnySingles: any,
) => {
  const ratingsText = `D: ${fixUserDuprRating(ratingDoubles)}  S: ${fixUserDuprRating(ratingSingles)}  SS: ${fixUserDuprRating(ratingSkinnySingles)}`;
  return ratingsText;
};

// Return address - city, state_abb country_abb
export const getUserAddress = (userData: any) => {
  return `${userData?.city ? userData?.city + ', ' : ''}${[userData?.state_abbreviation, userData?.country_abbreviation].filter(Boolean).join(' ')}`;
};

export const getUserCountyAddress = (userData: any) => {
  if (!userData) {
    return '';
  }
  const { city = '', state = '', country = '' } = userData;
  const parts = [city, state, country].filter(Boolean);
  return parts.join(', ');
};

export const getTimeWithCurrentTimeZone = (
  timeUtc: string,
  format: string = DateFormat.ddd_MM_D_h_mmA_z,
) => {
  return moment(timeUtc).tz(moment.tz.guess()).format(format);
};

export const canRemovePlayer = (
  gameFormatTypeId: number,
  playerToRemove: OptOutBodyDataType,
  userData: PoolPlayerType[],
) => {
  const minRequired =
    gameFormatTypeId === CountInt.count2 || gameFormatTypeId === CountInt.count6
      ? CountInt.count2
      : CountInt.count4;

  // Clone current userData and simulate removal
  const newUserData = userData.filter(p => p.id !== playerToRemove.id);

  // Count players per pool after removal
  const poolPlayerCounts: Record<string, number> = {};
  newUserData.forEach(player => {
    if (player.poolId) {
      const countToAdd =
        gameFormatTypeId === CountInt.count1 ? player?.players?.length || 0 : 1;
      poolPlayerCounts[player.poolId] =
        (poolPlayerCounts[player.poolId] || 0) + countToAdd;
    }
  });

  // Check if the player's own pool would go below minimum
  const newCountInPlayerPool = poolPlayerCounts[playerToRemove.poolId] || 0;

  // If player’s pool would fall below minimum, don't allow removal
  return newCountInPlayerPool >= minRequired;
};

export const openInExternalBrowser = async (url: string) => {
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    Linking.openURL(url);
  } else {
    console.warn('Invalid URI: ' + url);
  }
};
export const getTimezoneString = (time: {
  utc_offset: string;
  name: string;
}) => {
  return `(GMT${Number(time?.utc_offset) > 0 ? '+' + time?.utc_offset : time?.utc_offset}) ${time?.name} Standard Time`;
};

/**
 * this is just for dev and stage build
 */
const appVersion = DeviceInfo.getVersion();
const buildNumber = DeviceInfo.getBuildNumber();
const envLabel = Config.ENV ?? '';
const capitalizedEnvLabel =
  envLabel.charAt(0).toUpperCase() + envLabel.slice(1);

export const finalVersion = isiOS
  ? `Game Maker ${capitalizedEnvLabel} V${appVersion} (${buildNumber})`
  : `Game Maker V${appVersion} (${buildNumber})`;

export const convertTo24HourFormat = (time12h: string | null): string => {
  if (!time12h) {
    return '00:00';
  }

  const [timePart, modifier] = time12h?.toLowerCase().split(' ');
  let [hours, minutes] = timePart.split(':').map(num => parseInt(num, 10));

  if (modifier === 'pm' && hours < 12) {
    hours += 12;
  } else if (modifier === 'am' && hours === 12) {
    hours = 0;
  }

  const hoursStr = hours.toString().padStart(2, '0');
  const minutesStr = minutes.toString().padStart(2, '0');

  return `${hoursStr}:${minutesStr}`;
};
export const convert12HourFormat = (time24: string): string => {
  if (time24.includes('AM') || time24.includes('PM')) {
    return time24;
  }

  const [hourStr, minuteStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);

  const period = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour === 0 ? 12 : hour;

  return `${hour}:${minute.toString().padStart(2, '0')} ${period}`;
};
export const isvalidPhone = (txt: string) => {
  if (/^\d*$/.test(txt)) {
    return true;
  } else {
    return false;
  }
};

export const formatTimeWithZone = (time24h: string) => {
  const today = moment().format(DateFormat.YYYY_MM_DD);
  const fullTime = `${today} ${time24h}`;

  return moment
    .tz(fullTime, DateFormat.YYYY_MM_DD_HH_mm, deviceTimeZone)
    .format(DateFormat.H_MM_A_Z);
};

export const extractAddress = (item: object) => {
  let locationString = getUserAddress(item);
  if (
    (item?.time_ago || item?.time_ago === CountInt.count0) &&
    typeof item?.time_ago === 'number'
  ) {
    if (locationString) {
      locationString += ' • ';
    }
    locationString += `${timeAgoShort(item.time_ago)}`;
  }
  return locationString;
};

export function maskPhone(phone: string): string {
  const lastFour = phone.slice(-4);
  return `*** *** ${lastFour}`;
}

export const isHomeFeedAd = (adDetails: any) => {
  const dimensionRatio = adDetails.width / adDetails.height;
  const homeFeedMinRatio = 1;
  const homeFeedMaxRatio = 1.5;
  if (dimensionRatio >= homeFeedMinRatio && dimensionRatio < homeFeedMaxRatio) {
    return true;
  }
  return false;
};

export const isNewsFeedAd = (adDetails: any) => {
  const dimensionRatio = adDetails.width / adDetails.height;
  const newsFeedMinRatio = 5;
  if (dimensionRatio >= newsFeedMinRatio) {
    return true;
  }
  return false;
};

export const isDateValid = (selectedDate: string) => {
  const [yearStr, monthStr, dayStr] = selectedDate.split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);

  const parsedDate = new Date(year, month - 1, day);
  if (
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() + 1 !== month ||
    parsedDate.getDate() !== day
  ) {
    return false;
  } else {
    return true;
  }
};

export const isDateFuture = (date: string) => {
  const selectedDate = new Date(date);
  const today = new Date();
  const yesterday = new Date();
  const oneYearLater = new Date();

  // Normalize times to midnight UTC
  selectedDate.setUTCHours(
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
  );
  today.setUTCHours(
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
  );

  yesterday.setUTCHours(
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
  );
  yesterday.setDate(today.getDate() - 1);

  oneYearLater.setFullYear(today.getUTCFullYear() + CountInt.count1);
  oneYearLater.setUTCHours(
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
    CountInt.count0,
  );

  // Allow yesterday, today, and all future dates up to 1 year
  if (selectedDate < yesterday) {
    return false;
  } else if (selectedDate > oneYearLater) {
    return false;
  } else {
    return true;
  }
};

export const isDateWithin3Months = (date: string) => {
  const selectedDate = new Date(date);
  const today = new Date();
  const yesterday = new Date();
  const threeMonthsLater = new Date();

  // Reset to midnight UTC
  selectedDate.setUTCHours(0, 0, 0, 0);
  today.setUTCHours(0, 0, 0, 0);

  yesterday.setUTCHours(0, 0, 0, 0);
  yesterday.setDate(today.getDate() - 1);

  threeMonthsLater.setMonth(today.getUTCMonth() + 3);
  threeMonthsLater.setUTCHours(0, 0, 0, 0);

  // Allow yesterday → today → up to 3 months
  return selectedDate >= yesterday && selectedDate <= threeMonthsLater;
};

export const convertUTCtoTimezone = (timezone: any, time: string) => {
  const localTime = moment.utc(time).tz(timezone.iana_tz_identifier);
  const formatted = `${localTime.format(DateFormat.DDD_MMM_D)} | ${localTime.format(DateFormat.H_MM_A)} ${localTime.zoneAbbr()}`;
  return formatted;
};

export const convertUTCtoTimezoneForDetails = (timezone: any, time: string) => {
  const localTime = moment.utc(time).tz(timezone.iana_tz_identifier);
  const formatted = `${localTime.format(DateFormat.DDD_MMM_D)} ${localTime.format(DateFormat.H_MM_A)} ${localTime.zoneAbbr()}`;
  return formatted;
};

export const convertTimezoneToUTCTime = (
  date: string,
  time: string,
  timezone: string,
) => {
  const localTime = moment.tz(
    `${date} ${time}`,
    DateFormat.YYYY_DD_MMM_hh_mm_A,
    timezone,
  );
  return localTime.utc().toISOString();
};

export const convertUTCtoTimezoneTime = (timezone: any, time: string) => {
  const localTime = moment.utc(time).tz(timezone.iana_tz_identifier);
  const formatted = `${localTime.format(DateFormat.H_MM_A)} ${localTime.zoneAbbr()}`;
  return formatted;
};

export const getTimeInCurrentTimeZone = (timeUtc?: string) => {
  return moment(timeUtc).tz(moment.tz.guess()).format(DateFormat.H_MM_A_Z);
};

export const calculateAdHeight = (dimension: {
  height: number;
  width: number;
}) => {
  return dimension.height * (AdFullWidthWithPadding / dimension.width);
};

export const checkValidFieldInvite = ({
  firstName = '',
  lastName = '',
  phone = '',
  email = '',
  setFirstNameError = () => {},
  setLastNameError = () => {},
  setPhoneError = () => {},
  setEmailError = () => {},
  handleContinue = () => {},
}: {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  setFirstNameError?: (error: string) => void;
  setLastNameError?: (error: string) => void;
  setPhoneError?: (error: string) => void;
  setEmailError?: (error: string) => void;
  handleContinue?: () => void;
}) => {
  const completeAllFields = () => {
    ShowGlobalToast(
      'InputFieldError.ENTER_ALL_REQUIRED_FIELDS',
      ToastEnumType.error,
      TimeInSeconds.TIME_1000,
      ToastEnumType.modal,
    );
  };

  if (firstName?.trim() === '') {
    setFirstNameError('InputFieldError.EMPTY_FIRST_NAME');
    completeAllFields();
    return;
  }

  if (firstName?.length < CountInt.count3) {
    setFirstNameError('InputFieldError.VALID_FIRST_NAME');
    completeAllFields();
    return;
  }

  if (lastName?.trim() === '') {
    setLastNameError('InputFieldError.EMPTY_LAST_NAME');
    completeAllFields();
    return;
  }

  if (lastName?.length < CountInt.count3) {
    setLastNameError('InputFieldError.VALID_LAST_NAME');
    completeAllFields();
    return;
  }

  if ((!phone || phone.trim() === '') && (!email || email.trim() === '')) {
    ShowGlobalToast(
      'InputFieldError.PHONE_OR_EMAIL_REQUIRED',
      ToastEnumType.error,
      TimeInSeconds.TIME_1000,
      ToastEnumType.modal,
    );
    return;
  }

  if (email?.trim()) {
    if (!isEmailValid(email)) {
      setEmailError('InputFieldError.VALID_EMAIL');
      completeAllFields();
      return;
    }
  }

  if (phone?.trim()) {
    if (phone.length < CountInt.count6) {
      setPhoneError('InputFieldError.VALID_PHONE_ERROR');
      completeAllFields();
      return;
    }
  }

  handleContinue();
};

export const areArraysEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) {
    return false;
  }

  const sorted1 = [...arr1].sort();
  const sorted2 = [...arr2].sort();

  return sorted1.every((value, index) => value === sorted2[index]);
};

const SCATTER_RADIUS = 0.001; // Increased radius for more visible scattering

// Function to scatter overlapping markers
export const scatterOverlappingMarkers = (
  courts: any[],
  isMaxZoom: boolean,
) => {
  // Create deep copies to avoid mutating original data
  const scatteredCourts = courts.map(court => ({
    ...court,
    location_details: court.location_details
      ? { ...court.location_details }
      : null,
  }));
  const coordinateGroups: { [key: string]: any[] } = {};

  // Group courts by their coordinates (with some tolerance for floating point precision)
  scatteredCourts.forEach(court => {
    const lat =
      court?.latitude ||
      court?.location_details?.latitude ||
      court?.custom_latitude;
    const lng =
      court?.longitude ||
      court?.location_details?.longitude ||
      court?.custom_longitude;

    if (lat && lng) {
      // Round to 6 decimal places to group nearby coordinates
      const key = `${lat.toFixed(6)},${lng.toFixed(6)}`;
      if (!coordinateGroups[key]) {
        coordinateGroups[key] = [];
      }
      coordinateGroups[key].push(court);
    }
  });

  // Scatter overlapping markers
  Object.values(coordinateGroups).forEach(group => {
    if (group.length > 1) {
      group.forEach((court, index) => {
        if (index === 0) {
          return; // Keep the first marker at original position
        }

        // Calculate scatter position in a circular pattern
        const angle = (2 * Math.PI * index) / group.length;
        const scatterDistance =
          SCATTER_RADIUS * (1 + Math.floor(index / 8) * 0.5); // Increase radius for more markers

        const originalLat =
          court?.latitude ||
          court?.location_details?.latitude ||
          court?.custom_latitude;
        const originalLng =
          court?.longitude ||
          court?.location_details?.longitude ||
          court?.custom_longitude;

        if (originalLat && originalLng) {
          // Apply scatter offset
          const latOffset = Math.cos(angle) * scatterDistance;
          const lngOffset = Math.sin(angle) * scatterDistance;

          // Always set scattered coordinates on the court object itself for consistent access
          court._scattered_latitude = originalLat + latOffset;
          court._scattered_longitude = originalLng + lngOffset;
          court._is_scattered = true;

          // Also update the original properties to ensure compatibility
          if (court.latitude !== undefined) {
            court.latitude = originalLat + latOffset;
            court.longitude = originalLng + lngOffset;
          }
          if (court.location_details) {
            court.location_details.latitude = originalLat + latOffset;
            court.location_details.longitude = originalLng + lngOffset;
          }
          if (court.custom_latitude !== undefined) {
            court.custom_latitude = originalLat + latOffset;
            court.custom_longitude = originalLng + lngOffset;
          }
        }
      });
    }
  });

  return scatteredCourts;
};

export const getFullName = (item: any) => {
  return [item?.first_name, item?.last_name, item?.name_suffix]
    .filter(Boolean)
    .join(' ');
};

export const decodeBase64 = (base64String: string) => {
  try {
    const decodedString = atob(base64String);
    const decodedObj = decodedString ? JSON.parse(decodedString) : null;
    return decodedObj;
  } catch (error) {
    console.error('Error decoding Base64:', error);
    return null; // Or handle the error as appropriate for your application
  }
};
