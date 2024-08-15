
import Config from 'react-native-config';

const BASE_URL = `${Config.BASE_URL}`;

const API_ENDPOINTS = {
  LOGIN: `${BASE_URL}v1/users/sso/login`,
};

export default API_ENDPOINTS;

