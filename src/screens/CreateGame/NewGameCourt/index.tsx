import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, RefreshControl } from 'react-native';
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
import { Buttons, Labels, Placeholders } from '@constants/labels';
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
  CREATE_NEW_GAME,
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

const NewGameCourt = () => {
  const [filteredData, setFilteredData] = useState([]);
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
  const { courtsData } = useFetchCourts(MapRadius);
  const { lat: currentLat, long: currentLong } = useLocation();

  const handleToggleFavourite = (id: string | number) => {
    if (favCourtIds.includes(id)) {
      setFavCourtIds(favCourtIds.filter(item => item !== id));
    } else {
      setFavCourtIds([...favCourtIds, id]);
    }
  };

  useEffect(() => {
    if (courtsData && courtsData.length > 0) {
      setFilteredData(courtsData);
      dispatch(setCourts(courtsData));
    }
  }, [courtsData, dispatch]);

  useEffect(() => {
    const courtsFilteredData = courtsData.filter(court =>
      court?.court_name?.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredData(courtsFilteredData);
  }, [searchText, courtsData]);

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
    const updatedGameData = {
      ...gameData,
      location_id: selectedItem,
    };
    try {
      const response = await sendNewGameDetails(updatedGameData);
      if (response) {
        navigate(NEW_GAME_SUCCESS, { response: response });
      } else {
        return;
      }
    } catch (error) {
      alertBox(error);
    }
  };

  const _handleLoadMore = () => {
    if (!isLoadMore) {
      const pageValue =
        filteredData && filteredData?.length / Length.length10 + Length.length1;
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
            if (res?.meta?.requestStatus === Status.FULLFILLED) {
              setFilteredData(prevRes => prevRes?.concat(res?.payload));
            }
          })
          .finally(() => setIsLoadMore(false));
      } else {
        null;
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
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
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
            {filteredData.length === 0 && <NoCourtData />}
            <View style={styles.listView}>
              <CourtsList
                filteredData={filteredData}
                handleToggleFavourite={handleToggleFavourite}
                favCourtIds={favCourtIds}
                onPressCall={true}
                ListFooterComponent={() => {
                  return <>{isLoadMore ? <PaginationFooter /> : null}</>;
                }}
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
                fromForm
                  ? navigate(CREATE_NEW_GAME, { isBackPress: true })
                  : goBack();
              }}
              onNextPress={() => nextPress()}
            />
          </View>
        </View>
      )}
    </CommonSafeAreaView>
  );
};

export default NewGameCourt;

