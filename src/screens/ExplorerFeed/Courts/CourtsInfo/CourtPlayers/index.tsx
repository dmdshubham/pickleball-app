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
import { FlatList, Image, SafeAreaView, View } from 'react-native';
import { createStyles } from './styles';
import { Player, CourtsInfoRouteParams } from './types';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

const CourtPlayers = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const { courtId, playerIds } = route.params;

  const [isLoading, setIsLoading] = useState(false);

  const [playerData, setPlayerData] = useState<Player[]>([]);
  const [filteredData, setFilteredData] = useState<Player[]>([]);
  const [currentSearchText, setCurrentSearchText] = useState('');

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

  const renderPlayer = (item: Player) => (
    <View style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View style={[styles.circle, { borderColor: Color.americanOrange }]}>
            {item?.profile_image ? (
              <Image
                source={{ uri: item.profile_image }}
                style={styles.imageUser}
              />
            ) : item?.gender === GenderPrefix?.Male ? (
              <DefaultBoyImg
                height={Dimension.medium1}
                width={Dimension.medium1}
              />
            ) : item?.gender === GenderPrefix?.Female ? (
              <DefaultGirlImg
                height={Dimension.medium1}
                width={Dimension.medium1}
              />
            ) : (
              <Image source={CHAT_USER_DEFAULT_PIC} style={styles.imageUser} />
            )}

            <View style={styles.ratingContainer}>
              <LookingToPlay />
            </View>
          </View>
          <View style={styles.rightContainer}>
            <View style={styles.topContainer}>
              <View style={styles.nameContainer}>
                <Text
                  content={`${item?.first_name} ${item?.last_name}`}
                  fontFamily={Fonts.workSansRegular}
                  fontSize={FontSizes.fontSmall4}
                  color={Color.white}
                />
                <Text
                  content={[
                    item?.city,
                    item?.state_title,
                    item?.country_abbreviation,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                  fontFamily={Fonts.workSansRegular}
                  fontSize={FontSizes.fontSmall4}
                  color={Color.aquaMarine1}
                  style={styles.marginTop2}
                />
              </View>
              {item.friend_to_user ? (
                <FavouriteSelected
                  height={Height.height24}
                  width={Height.height24}
                />
              ) : null}
            </View>
            <View style={styles.bottomContainer}>
              <Text
                content={`D: ${item?.rating_doubles}  S: ${item?.rating_singles}  SS: ${item?.rating_skinny_singles}`}
                fontFamily={Fonts.workSansRegular}
                fontSize={FontSizes.fontSmall4}
                color={Color.aquaMarine1}
                style={styles.marginTop4}
              />
            </View>
          </View>
        </View>
      </Card>
    </View>
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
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
        renderItem={({ item }) => renderPlayer(item)}
        keyExtractor={item => item?.uuid}
      />
    </SafeAreaView>
  );
};

export default CourtPlayers;
