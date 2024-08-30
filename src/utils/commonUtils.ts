import { Days, LocationDeltas } from "@enums/ENUM";
import Geolocation from "@react-native-community/geolocation";
import moment from "moment";
import formats from "@constants/formats";
import { ApiKeys } from "@constants/labels";
import filePath from "@constants/path";
import { isiOS } from "@constants/platform";

export const calculatePasswordStrength = (password: string) => {
  let strength = 0;
  if (password.length > 5) {strength += 1;}
  if (password.length > 10) {strength += 1;}
  if (/[A-Z]/.test(password)) {strength += 1;}
  if (/[0-9]/.test(password)) {strength += 1;}
  if (/[^A-Za-z0-9]/.test(password)) {strength += 1;}
  return strength;
};

export const calculateRadiusInMeter = (radius: number) => radius * 1609.34; // 1 mile = 1609.34 mtrs

export const getCurrentPosition = async () => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: LocationDeltas.LATITUDE_DELTA,
          longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
        };
        resolve(location);
      },
      (error) => reject(error),
      { enableHighAccuracy: true }
    );
  });
};

export const isWithinOpenHours = (openHours) => {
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

export const profilePicUtil = (path) =>{
  const uploadImgParams = new FormData();
  uploadImgParams.append(ApiKeys.FILE, {
    uri: isiOS ? path.replace(filePath.FILE, '') : path,
    type: formats.IMAGE_JPEG,
    name: 'image.jpg',
  });
  return uploadImgParams;
};
