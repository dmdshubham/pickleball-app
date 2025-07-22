/* eslint-disable complexity */
import { getCourtPlayers } from '@apis/Services/courtsApiService';
import {
  CHAT_USER_DEFAULT_PIC,
  DefaultBoyImg,
  DefaultGirlImg,
  FavouriteSelected,
} from '@assets/images';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Card from '@components/Card';
import Header from '@components/Header';
import LookingToPlay from '@components/LookingToPlay';
import SearchBar from '@components/NewSearchBar';
import Text from '@components/Text';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  GenderPrefix,
  Height,
} from '@constants/common';
import * as screens from '@constants/screens';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, navigate } from '@utils/navUtils';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { createStyles } from './styles';
import { Player, CourtsInfoRouteParams } from './types';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ProfileStatusCard from '@components/ProfileStatusCard';
import { changeFriendObj } from '../../../../../models/friendsGameModel';
import SignUpModal from '@components/SignUpModal';
import { isGuestUser } from '@utils/authRoles';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import useFollowUser from '@redux/hooks/useFollowUser';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const CourtPlayers = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const { courtId, playerIds } = route.params;

  const [isLoading, setIsLoading] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);

  const [playerData, setPlayerData] = useState<Player[]>([]);
  const [filteredData, setFilteredData] = useState<Player[]>([]);
  const [currentSearchText, setCurrentSearchText] = useState('');
  const isGuestLogin = isGuestUser();
  const [isShowConfirmation, setIsShowConfirmation] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<boolean>(null);
  const { loading: loadingFriendRequest, followUser } = useFollowUser();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const handleBack = () => {
    goBack();
  };

  useEffect(() => {
    if (currentSearchText.trim() === '') {
      setFilteredData(playerData);
    } else {
      const filtered = playerData?.filter(item =>
        item?.first_name
          .toLowerCase()
          .includes(currentSearchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [currentSearchText, playerData]);

  useEffect(() => {
    const fetchCourtPlayers = async () => {
      try {
        const data = await getCourtPlayers({ players_checkedin: playerIds });
        setPlayerData(data);
      } catch (e) {
        sentryCaptureException(e, sentryEvents.COURT_CHECKED_IN_PLAYERS);
      } finally {
        setIsLoading(false);
      }
    };
    setIsLoading(true);
    fetchCourtPlayers();
  }, [courtId, playerIds]);

  const openUserDetails = item => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      if (userData?.uuid === item?.uuid) {
        navigate(screens.USER_PROFILE, {
          userId: item?.uuid,
        });
      } else {
        navigate(screens.USER_PROFILE_OTHER, {
          userId: item?.uuid,
        });
      }
    }
  };
  const onFollow = (id: string) => {
    followUser(id);
  };
  return (
    <CommonSafeAreaView>
      {isLoading && <ActivityIndicatorComponent visible={isLoading} />}
      <Header
        goBack={handleBack}
        title={'Buttons.BACK'}
        onPressRightText={() => {
          navigate(screens.ADD_COURT_NAVIGATOR, {
            screen: screens.ADD_NEW_COURT,
            params: { isEdit: true, courtId: courtId },
          });
        }}
      />
      <View style={styles.subContainer}>
        <SearchBar
          searchText={currentSearchText}
          handleSearch={setCurrentSearchText}
          placeHolder={t('Labels.myAccount.searchByUser')}
          autoFocus={false}
          isNumberAccept={true}
          style={{ height: Height.height48 }}
        />
      </View>
      <FlatList
        data={filteredData || []}
        renderItem={({ item }) => (
          <ProfileStatusCard
            item={changeFriendObj(item, 'Labels.setStatus.OnTheCourts')}
            onCardPress={() => openUserDetails(item)}
            setIsShowConfirmation={setIsShowConfirmation}
            setSelectedItem={setSelectedItem}
            isShowLocations={false}
          />
        )}
        keyExtractor={item => item?.uuid}
      />
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
      <AlertModal
        isSheetVisible={isShowConfirmation}
        setSheetVisible={() => setIsShowConfirmation(false)}
        title={'Labels.exploreScreen.confirmFriendRequestSend'}
        alertFor={'Buttons.YES'}
        followUser={() => {
          setIsShowConfirmation(false);
          onFollow(selectedItem?.userId);
        }}
      />
    </CommonSafeAreaView>
  );
};

export default CourtPlayers;
