import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS, {
  getEventsTourneyEndpoint,
} from '@apis/Config/apiEndpoints';
import {
  pickupUpcomingGameParams,
  UpcomingGameParams,
} from '@screens/HomeFeed/NewsTab/hooks/useUpcomingGame';
import {
  EventsTourneyEndpointParams,
  HomeStateParams,
  HomeFeedNewsParams,
} from '@apis/Types';
import { SliderValues } from '@enums/ENUM';
import { CountInt, DateFormat, UnitOfTime } from '@constants/common';
import { AdvertiseParams } from '@redux/reducers/getAdvertiseSlice';
import moment from 'moment';
import { decodeBase64 } from '@utils/commonUtils';

export const homeFeedNewsApi = async ({
  pageNum = 1,
  pageLimit = 10,
}: HomeFeedNewsParams) => {
  try {
    const url = `${API_ENDPOINTS.HOME_FEED_NEWS}?use_camel_case=true&column=CONTENT_AREA_HOME_PAGE_COLUMN&sort_order=desc&sort_by=display_order,date_updated&order_by=desc&page_size=${pageLimit}&current_page=${pageNum}`;
    const response = await getData(url);
    const newListArr: any[] = [];
    response?.results?.widgets?.forEach((item: any) => {
      const newsDetails = decodeBase64(item?.metadata);
      newsDetails?.blockComponents?.forEach((newsItem: any) => {
        if (newsItem?.type === 'NEWS' && !newListArr.includes(newsItem?.slug)) {
          newListArr.push(newsItem.slug);
        }
      });
    });
    const newsUrl = `${API_ENDPOINTS.HOME_FEED_NEWS_ARTICLES}?is_active=true&is_blog=false&use_camel_case=true&order_by=desc&sort_by=date_created&news_slugs=${newListArr?.join(',')}`;
    const newsResponse = await getData(newsUrl);
    return {
      response: newsResponse?.results?.newsArticles,
      onEndReached: response?.results?.widgets?.length < pageLimit,
      currentPage: response?.currentPage,
    };
  } catch (errror) {
    return [];
  }
};

export const homeFeedDealsApi = async (pageNum: number) => {
  try {
    const url = `${API_ENDPOINTS.HOME_FEED_DEALS}?page=${pageNum}&limit=10`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getAdvertiseApi = async (advertiseData: AdvertiseParams) => {
  try {
    let url = API_ENDPOINTS.GET_ADVERTISE + advertiseData.zoneId;
    url = `${url}?place=${advertiseData.place}`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getZonesApi = async (zoneLimit: number) => {
  const params = `limit=${zoneLimit}`;
  const url = `${API_ENDPOINTS.GET_ZONE}?${params}`;
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getNearByTournamentApi = async (
  latitude: number,
  longitude: number,
  distance: number,
) => {
  const params = `latitude=${latitude}&longitude=${longitude}&distance=${distance}&unit_of_distance=miles`; // For now, setting distance in miles
  const url = `${API_ENDPOINTS.NEAR_BY_TOURNAMENTS}?${params}`;
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getEventsTourneyApi = async (
  params: EventsTourneyEndpointParams,
) => {
  const response = await getData(getEventsTourneyEndpoint(params));
  return response;
};

export const getMyGroupsApi = async () => {
  const response = await getData(API_ENDPOINTS.MY_GROUPS);
  return response;
};

export const getUpcomingGameApi = async (params: UpcomingGameParams) => {
  try {
    const url = `${API_ENDPOINTS.UPCOMING_GAME}?page=${params?.page}&limit=${params?.limit}`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getPickupUpcomingGameApi = async (
  params: pickupUpcomingGameParams,
) => {
  try {
    const url = `${API_ENDPOINTS.PICKUP_UPCOMING_GAME}?page=${params?.page}&limit=${params?.limit}&view=${params?.view}`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const homeFeedStatsApi = async ({
  lat = CountInt.count0,
  long = CountInt.count0,
  radius_game = SliderValues.DEFAULT,
  radius_looking_to_play = SliderValues.DEFAULT,
  radius_court = SliderValues.DEFAULT,
}: HomeStateParams) => {
  const date = moment()
    .startOf(UnitOfTime.day)
    .utc()
    .format(DateFormat.YYYY_MM_DDTHH_mm_ss_z);
  const response = await getData(
    `${API_ENDPOINTS.HOME_FEED_STATS}?date=${date}&lat=${lat}&long=${long}&radius_game=${radius_game}&radius_looking_to_play=${radius_looking_to_play}&radius_court=${radius_court}`,
  );
  return response;
};
