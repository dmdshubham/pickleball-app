const API_ERROR_RESPONSE = {
  NO_INTERNET: 'No internet connection. Please check your network settings.',
  SERVER_ERROR: 'We had trouble connecting to the server.',
  ERROR_401: 'You are not authorized. Please log in again.',
  ERROR_404: 'Requested resource not found.',
  ERROR_500: 'Server error. Please try again later.',
  DEFAULT_ERROR_MESSAGE: 'An unexpected error occurred.',
  NO_INTERNET_CONNECTION: 'No internet connection.',
  ERROR_BOUNDRY_DEFAULT: 'Error caught in ErrorBoundary:',
  SOMETHING_WENT_WRONG: 'Something went wrong.',
  POST_RATINGS_API_ERROR: 'Error posting ratings',
  POST_COURT_DETAILS_ERROR: 'Error in adding court details',
  ERROR_412:
    'Your account is not verified, Please verify your account before login.',
  POST_CREATE_GAME_API_ERROR: 'Error posting game details',
  EDIT_GAME_API_ERROR: 'Error editing game details.',
  FAV_COURT_ERROR: 'You cannot select more than 5 favorite locations.',
  FAV_COURT_SERVER_ERROR: 'cannot have more than 5 favorite locations',
  NO_INTERNET_TITLE: 'NO_INTERNET',
  INVALID_INPUT_MESSAGE:
    'The provided input is invalid. Please review and correct your entries.',
  PHONE_NUMBER_ERROR: 'Invalid mobile number',
  PHONE_NUMBER_NOT_VALID:
    'The mobile number you entered is not valid. Please check and try again.',
  SSO_LOGIN_ERROR: 'Error logging in with SSO',
  ADD_MEMBER_TO_CHAT_GROUP: 'Add Member To Chat Group',
  REMOVE_USER_TO_CHAT_GROUP: 'Remove User To Chat Group',
  SCHEDULE_ERROR: 'Error fetching schedule',
  ERROR_OPEN_URL: "Don't know how to open this URL: ",
  RECENT_LOCATION_ERROR: 'Error recent location',
  POST_CREATE_ORGANIZE_SETTINGS: 'Error on create organize play settings',
  TOKEN_REQUIRED: 'Token required',
  PLEASE_LOGIN: 'Login required to access this feature.',
  GET_GAME_DETAILS_ERROR: 'getgamedetails',
  PROFILE: 'v1/users/profile',
  Unauthorized: 'Unauthorized',
  UserAccountDeleted: 'User account has been deleted',
};

const API_RESPONSE = {
  INCORRECT_USERNAME_PASSWORD: 'incorrect username or password',
  ERROR_404: '404 Not Found',
};

export { API_RESPONSE, API_ERROR_RESPONSE };
