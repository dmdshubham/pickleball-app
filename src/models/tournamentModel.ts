import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import { DateFormat } from '@constants/common';
import moment from 'moment';

export const validateTournamentData = tournamentRes => {
  let tournamentResult = {};
  tournamentResult.tournaments = tournamentRes?.result ?? [];
  tournamentResult.totalRecords = tournamentRes?.totalRecords ?? 0;
  return tournamentResult;
};

export const eventTourneyDataFactory = (
  rawDataList: Array<{
    uuid: string;
    logo: string;
    url: string;
    location_city: string;
    location_state: string;
    location_country: string;
    title: string;
    start_datetime: string;
    end_datetime: string;
  }>,
): EventTourneyItemProps[] => {
  return rawDataList?.map(json => ({
    id: json?.uuid,
    logo: json?.logo,
    url: json?.url,
    location:
      json?.location_city && json?.location_state && json?.location_country
        ? `${json?.location_city}, ${json?.location_state}, ${json?.location_country}`
        : json?.location_city && json?.location_state
          ? `${json?.location_city}, ${json?.location_state}`
          : json?.location_city
            ? `${json?.location_city}`
            : json?.location_state
              ? `${json?.location_state}`
              : json?.location_country
                ? `${json?.location_country}`
                : '',
    title: json?.title,
    startDate: moment.utc(json?.start_datetime).format(DateFormat.MMM_DD_YYYY),
    endDate: moment.utc(json?.end_datetime).format(DateFormat.MMM_DD_YYYY),
  }));
};

export const eventLeaguesDataFactory = (
  rawDataList: Array<{
    uuid: string;
    logo: string;
    url: string;
    location_city: string;
    location_state: string;
    location_country: string;
    title: string;
    start_datetime: string;
    end_datetime: string;
  }>,
): EventLeagueItemProps[] => {
  return rawDataList?.map(json => ({
    id: json?.uuid,
    logo: json?.logo,
    url: json?.url,
    address1:
      json?.location_city && json?.location_state
        ? `${json?.location_city}, ${json?.location_state}`
        : json?.location_city
          ? `${json?.location_city}`
          : json?.location_state
            ? `${json?.location_state}`
            : '',
    address2: `${json?.location_country}`,
    title: json?.title,
    startDate: moment.utc(json?.start_datetime).format(DateFormat.MMM_DD_YYYY),
    endDate: moment.utc(json?.end_datetime).format(DateFormat.MMM_DD_YYYY),
  }));
};
