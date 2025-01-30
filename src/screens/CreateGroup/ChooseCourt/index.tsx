import { Fragment, useCallback, useEffect, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { useDispatch } from 'react-redux';

import globalStyles from '@styles/globalStyles';
import CourtsList from '@components/CourtsList';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import ToggleButton from '@components/Button/ToggleButton';
import CustomMap from '@components/CustomMap';
import { useFetchLocation } from '@hooks/useFetchLocation';
import OnboardingFooter from '@components/Footer/Onboarding';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  MapRadius,
  PointValue,
  Spacing,
  Steps,
  Timeout,
} from '@constants/common';
import { rf } from '@utils/commonUtils';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Court, Location } from '../../../types/common';
import { createGroupStyles } from '../styles';
import { LocationCordinatesTypes, Status } from '@enums/ENUM';
import { SelectedCourtTypeProps, ChooseFavCourtProps } from '../types';
import { useTranslation } from 'react-i18next';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT, APP } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import ActivityIndicator from '@components/ActivityIndicator';
import PaginationFooter from '@components/PaginationFooter';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useLocation } from '@hooks/useLocation';
import { isiOS } from '@constants/platform';

const ChooseFavCourt = ({
  setCurrentStep,
  setSelectCourtValues,
  onPressNext,
}: ChooseFavCourtProps) => {
  const dispatch = useDispatch();
  const { courtsData, loading } = useFetchCourts(MapRadius);
  const { lat: currentLat, long: currentLong } = useLocation();

  const [searchText, setSearchText] = useState<string>('');
  const [filteredData, setFilteredData] = useState<Court[] | null>(null);
  const [favCourtIds, setFavCourtIds] = useState<any>([]);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState<Location>({
    latitude: LocationCordinatesTypes.latitude,
    longitude: LocationCordinatesTypes.longitude,
    longitudeDelta: LocationCordinatesTypes.longitudeDelta,
    latitudeDelta: LocationCordinatesTypes.latitudeDelta,
  });
  const [selectedCourts, setSelectedCourts] = useState<
    SelectedCourtTypeProps[]
  >([]);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const { getFavCourt } = useFavCourtLocation();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);

  const { t } = useTranslation();
  useFetchLocation({ setLocation });

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text === '') {
      setFilteredData(courtsData?.Data);
    } else {
      const filtered = courtsData?.Data?.filter(court =>
        court?.court_name.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  };

  const handleToggleFavourite = (id: number | string) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter((item: any) => item !== id));
    } else {
      favCourtIds?.length < Length.length5 &&
        setFavCourtIds([...favCourtIds, id]);
    }
  };

  const toggleCourtSelection = useCallback((location_id: string | number) => {
    setSelectedCourts(prevSelectedCourts => {
      const courtExists = prevSelectedCourts.find(
        court => court.location_id === location_id,
      );
      let updatedCourts;
      if (courtExists) {
        updatedCourts = prevSelectedCourts.filter(
          court => court.location_id !== location_id,
        );
      } else {
        if (prevSelectedCourts.length >= Length.length4) {
          return prevSelectedCourts;
        }
        updatedCourts = [
          ...prevSelectedCourts,
          { location_id, is_home_court: false },
        ];
      }
      return updatedCourts.map((court, index) => ({
        ...court,
        is_home_court: index === Length.length0,
      }));
    });
  }, []);

  useEffect(() => {
    setSelectCourtValues({
      locations: selectedCourts,
    });
  }, [selectedCourts]);

  useEffect(() => {
    if (courtsData?.Data && courtsData?.Data.length > 0) {
      setFilteredData(courtsData?.Data);
      dispatch(setCourts(courtsData?.Data));
    }
  }, [courtsData?.Data, dispatch]);

  const toggleView = useCallback(() => {
    setIsListView(prevState => !prevState);
  }, []);

  const _handleBackPress = useCallback(() => {
    setCurrentStep(Steps.Step1);
  }, [setCurrentStep, Steps.Step1]);

  const isDisabled =
    favCourtIds?.length > Length.length0
      ? ButtonRole.primary
      : ButtonRole.default;

  const onRefresh = async () => {
    setIsRefreshing(true);
    await getFavCourt();
    setIsRefreshing(false);
  };
  const _handleLoadMore = () => {
    if (!isLoadMore && currentLat !== null && currentLong !== null) {
      const pageValue =
        filteredData &&
        Math.ceil(filteredData?.length / Length.length20) + Length.length1;
      if (Number.isInteger(pageValue)) {
        const courtParams = {
          lat: currentLat,
          long: currentLong,
          page: pageValue,
          radius: MapRadius,
        };
        setIsLoadMore(true);
        dispatch(getCourts(courtParams))
          .then(res => {
            if (
              res?.meta?.requestStatus === Status.FULLFILLED &&
              res?.payload?.Data?.length
            ) {
              setFilteredData(prevRes => [
                ...(prevRes || []),
                ...res.payload.Data,
              ]);
            }
          })
          .finally(() => setIsLoadMore(false));
      }
    }
  };
  return (
    <View style={globalStyles.flex1}>
      <ActivityIndicator visible={!filteredData || loading} />
      <View style={createGroupStyles.topContainer}>
        {isListView ? (
          <Fragment>
            <View style={createGroupStyles.chooseCourtHeader}>
              <Text
                fontSize={rf(FontSizes.fontLarge6)}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.newGroup.ChooseFavGroup'}
                style={createGroupStyles.chooseGroupText}
              />
              <Text
                fontSize={rf(FontSizes.fontMedium1)}
                fontFamily={Fonts.sfProRegular}
                content={'Labels.newGroup.ChooseFavGroup'}
                style={createGroupStyles.chooseGroupCourtText}
              />
              <SearchBar
                searchText={searchText}
                handleSearch={handleSearch}
                placeHolder={'Placeholders.SEARCH_COURT'}
              />
              <Text
                content={t('Labels.onboarding.Cant_Find_Court')}
                links={[
                  {
                    text: t('Labels.onboarding.Add_Court'),
                    onPress: () => {
                      navigate(APP, {
                        screen: ADD_COURT_NAVIGATOR,
                        params: {
                          screen: ADD_NEW_COURT,
                        },
                      });
                    },
                    style: { color: Color.arcticLime },
                  },
                ]}
                fontFamily={Fonts.sfProRegular}
                fontSize={FontSizes.fontMedium1}
              />
            </View>
            <View style={createGroupStyles.subContainer}>
              {filteredData?.length === Length.length0 ? <NoCourtData /> : null}
              <View
                style={
                  isListView
                    ? createGroupStyles.listView
                    : createGroupStyles?.mapView
                }>
                {isListView ? (
                  <CourtsList
                    filteredData={filteredData}
                    handleToggleFavourite={val => {
                      handleToggleFavourite(val);
                      toggleCourtSelection(val);
                    }}
                    favCourtIds={favCourtIds}
                    onPressCall={true}
                    ListFooterComponent={() => {
                      return (
                        <Fragment>
                          {isLoadMore ? <PaginationFooter /> : null}
                        </Fragment>
                      );
                    }}
                    isBorderSelection={true}
                    onEndReached={_handleLoadMore}
                    onEndReachedThreshold={PointValue.point5}
                    scrollEnabled
                    scrollEventThrottle={
                      isiOS ? Timeout.Timeout700 : CountInt.count0
                    }
                    refreshControl={
                      <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={onRefresh}
                        tintColor={Color.white}
                        colors={[Color.white]}
                      />
                    }
                  />
                ) : null}
              </View>
            </View>
          </Fragment>
        ) : null}
        {!isListView ? (
          <>
            <Text
              fontSize={rf(FontSizes.fontMedium5)}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.newGroup.ChooseYouFavCourt'}
              style={createGroupStyles.mapHeadingText}
            />
            <CustomMap
              location={location}
              radius={MapRadius}
              courts={filteredData}
              showBottomSheet={true}
              favCourtIds={favCourtIds}
              isFullScreenMap={true}
              style={createGroupStyles.customMap}
            />
          </>
        ) : null}
        <ToggleButton
          isListView={isListView}
          toggleView={toggleView}
          bottomPosition={Spacing.large2}
        />
      </View>
      <View style={createGroupStyles.bottomContainer}>
        <View style={createGroupStyles.footerBg}>
          <OnboardingFooter
            style={createGroupStyles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.BACK'}
            nextTitle={'Buttons.NEXT'}
            role={isDisabled}
            isNextDisable={favCourtIds?.length === Length.length0}
            onBackPress={_handleBackPress}
            onNextPress={onPressNext}
          />
        </View>
      </View>
    </View>
  );
};

export default ChooseFavCourt;
