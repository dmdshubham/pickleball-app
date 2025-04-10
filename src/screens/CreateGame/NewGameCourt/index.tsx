import React, { Fragment, useEffect, useState } from 'react';
import { View, RefreshControl } from 'react-native';
import {
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
  Length,
  MapRadius,
  PointValue,
  Timeout,
} from '@constants/common';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate } from '@utils/navUtils';
import { styles } from './styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import CourtsList from '@components/CourtsList';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { useDispatch } from 'react-redux';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { getCourts, setCourts } from '@redux/reducers/courtsSlice';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import {
  ADD_COURT_NAVIGATOR,
  ADD_NEW_COURT,
  APP,
  BRACKET_PICKUP_PICKLEBALL,
  NEW_GAME_SUCCESS,
} from '@constants/screens';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute } from '@react-navigation/native';
import useCreateNewGame from '@redux/hooks/useCreateNewGame';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { alertBox } from '@utils/commonUtils';
import PaginationFooter from '@components/PaginationFooter';
import { Status } from '@enums/ENUM';
import { isiOS } from '@constants/platform';
import { useLocation } from '@hooks/useLocation';
import { Court } from '../../../types/common';

const NewGameCourt = () => {
  const [filteredData, setFilteredData] = useState<Court[] | null>(null);
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const { sendNewGameDetails, data, loading } = useCreateNewGame();
  const [isLoadMore, setIsLoadMore] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const route = useRoute();
  const { gameData, fromForm } = route.params;

  const dispatch = useDispatch();
  const { t } = useTranslation();
  useEffect(() => {
    getFavCourt();
  }, []);
  const navigation = useNavigation();
  const { favCourtData, getFavCourt } = useFavCourtLocation();
  const { courtsData, loading: courtLoading } = useFetchCourts(MapRadius);
  const { lat: currentLat, long: currentLong } = useLocation();

  const handleToggleFavourite = (id: string | number) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter(item => item !== id));
    } else {
      setFavCourtIds([...favCourtIds, id]);
    }
  };

  useEffect(() => {
    if (courtsData?.Data && courtsData?.Data?.length > Length.length0) {
      setFilteredData(courtsData?.Data);
      dispatch(setCourts(courtsData?.Data));
    }
  }, [courtsData, dispatch]);

  useEffect(() => {
    if (searchText?.length > Length.length0) {
      const courtsFilteredData = courtsData?.Data.filter(court =>
        court?.court_name?.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredData(courtsFilteredData);
    }
  }, [searchText]);

  const handleSearch = (value: string) => {
    setSearchText(value?.trim());
  };

  const checkNextButton = () => {
    if (selectedItem) {
      return ButtonRole.primary;
    } else {
      return ButtonRole.default;
    }
  };

  const nextPress = async () => {
    if (!selectedItem) {
      return;
    }
    const updatedGameData = {
      ...gameData,
      location_id: selectedItem,
    };
    try {
      const response = await sendNewGameDetails(updatedGameData);
      if (response) {
        navigate(NEW_GAME_SUCCESS, { response: response });
      }
    } catch (error) {
      alertBox(error);
    }
  };

  const _handleLoadMore = () => {
    if (!isLoadMore && currentLat !== null && currentLong !== null) {
      const pageValue =
        filteredData && filteredData?.length / Length.length20 + Length.length1;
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

  const onRefresh = async () => {
    setIsRefreshing(true);
    await getFavCourt();
    setIsRefreshing(false);
  };

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent
        visible={!filteredData || loading || courtLoading}
      />
      <View style={styles.container}>
        <Text
          content={'Labels.gameScreen.selectCourt'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge4}
          style={globalStyles.primaryText}
        />
        <Text
          style={[globalStyles.subHeading, styles.marginBxLarge2]}
          content={'Labels.gameScreen.selectCourtSubHeading'}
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
        <View style={styles.subContainer}>
          {filteredData?.length === Length.length0 && <NoCourtData />}
          <View style={styles.listView}>
            <CourtsList
              filteredData={filteredData}
              handleToggleFavourite={handleToggleFavourite}
              favCourtIds={favCourtIds}
              onPressCall={true}
              ListFooterComponent={() =>
                isLoadMore ? (
                  <Fragment>
                    <PaginationFooter />
                  </Fragment>
                ) : null
              }
              onEndReached={_handleLoadMore}
              onEndReachedThreshold={PointValue.point2}
              isBorderSelection
              selectedItem={selectedItem}
              setSelectedItem={setSelectedItem}
              scrollEnabled
              scrollEventThrottle={isiOS ? Timeout.Timeout700 : 0}
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  tintColor={Color.white}
                  colors={[Color.white]}
                />
              }
            />
          </View>
        </View>
        <View style={styles.footerBg}>
          <OnboardingFooter
            backTitle={'Buttons.CANCEL'}
            role={checkNextButton()}
            onBackPress={() => {
              fromForm ? navigate(BRACKET_PICKUP_PICKLEBALL) : goBack();
            }}
            onNextPress={() => nextPress()}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default NewGameCourt;
