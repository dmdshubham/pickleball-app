import Header from '@components/Header';
import {
  ButtonRole,
  Color,
  CountInt,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Opacity,
  Radius,
  Spacing,
  Timeout,
  Width,
} from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack } from '@utils/navUtils';
import {
  FlatList,
  Modal,
  RefreshControl,
  TouchableOpacity,
  View,
} from 'react-native';
import { createConnectPartnerStyles } from './styles';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import {
  deletePickupGamePartners,
  fetchPickupGamePairPlayers,
  putPickupGameCreatePartners,
} from '@redux/reducers/bracketsSlice';
import { PickupGamePairPlayerListProps } from '../../../types/common';
import ProfileRatingCard from '@components/ProfileRatingCard';
import { fixUserDuprRating } from '@utils/commonUtils';
import { BlurTypeEnum, BracketBuilderEnum, Status } from '@enums/ENUM';
import Text from '@components/Text';
import { ANIMATION_TYPE } from '@constants/enum';
import { CrossIcon } from '@assets/images';
import { t } from 'i18next';
import CommonAlertModal from '@components/CommonAlertModal';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { BlurView } from '@react-native-community/blur';
import CommonSafeAreaView from '@components/CommonSafeareaView';

interface ConnectPlayerInfoProps {
  player_one_uuid: string;
  player_one_email: string;
  player_one_first_name: string;
  player_one_last_name: string;
  player_one_middle_name: string;
  player_one_name_suffix: string;
  player_one_profile_image: string;
  player_one_dupr_id: string;
  player_one_rating_singles: number;
  player_one_rating_doubles: number;
  player_one_rating_skinny_singles: number;
  player_one_city: string;
  player_one_state_abbreviation: string;
  player_one_country_abbreviation: string;
  player_one_phone: number;
  player_two_uuid: string;
  player_two_email: string;
  player_two_first_name: string;
  player_two_last_name: string;
  player_two_middle_name: string;
  player_two_name_suffix: string;
  player_two_profile_image: string;
  player_two_dupr_id: string;
  player_two_rating_singles: number;
  player_two_rating_doubles: number;
  player_two_rating_skinny_singles: number;
  player_two_city: string;
  player_two_state_abbreviation: string;
  player_two_country_abbreviation: string;
  player_two_phone: string;
  player_one_gender: string;
}

interface RenderProfileProps {
  item: ConnectPlayerInfoProps;
}

const ConnectPartners = () => {
  const { theme } = useTheme();
  const route = useRoute();
  const dispatch = useDispatch<AppDispatch>();
  const styles = createConnectPartnerStyles(theme);
  const [isPlayerListLoading, setIsPlayerListLoading] =
    useState<boolean>(false);
  const [gamePlayerListInfo, setGamePlayerListInfo] =
    useState<PickupGamePairPlayerListProps>();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showPartnerModal, setShowPartnerModal] = useState<boolean>(false);
  const [showChangePartnerAlert, setShowChangePartnerAlert] =
    useState<boolean>(false);
  const [loadingButtons, setLoadingButtons] = useState<{
    [key: string]: boolean;
  }>({});
  const [connectPlayerInfo, setConnectPlayerInfo] =
    useState<ConnectPlayerInfoProps>();
  const [selectedPairPlayerInfo, setSelectedPairPlayerInfo] =
    useState<ConnectPlayerInfoProps>();
  const [lastSelectedPartner, setLastSelectedPartner] = useState<String>("");
  const [genderAlert, setGenderAlert] = useState<boolean>(false);
  const { gameDayId, formatID, playerGroupId } = route?.params;

  useFocusEffect(
    useCallback(() => {
      if (gameDayId) {
        _handleGamePairPlayerList(gameDayId, CountInt.count1);
      }
    }, [gameDayId]),
  );
  const _handleGamePairPlayerList = useCallback(
    (game_day_id: string, offset: number) => {
      setIsPlayerListLoading(true);
      dispatch(
        fetchPickupGamePairPlayers({
          game_day_id: game_day_id,
          page: offset,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            setGamePlayerListInfo(res.payload as PickupGamePairPlayerListProps);
          }
        })
        .finally(() => setIsPlayerListLoading(false));
    },
    [dispatch, gameDayId],
  );
  const _handleOnSelectPartner = useCallback(
    (game_day_id: string, player_one_id: string, player_two_id: string) => {
      setLoadingButtons(prev => ({ ...prev, [player_two_id]: true }));
      const apiParams = {
        game_day_id: game_day_id,
        player_one_id: player_one_id,
        player_two_id: player_two_id,
      };
      dispatch(putPickupGameCreatePartners(apiParams))
        .then(() => { })
        .finally(() => {
          setConnectPlayerInfo(undefined);
          setSelectedPairPlayerInfo(undefined);
          _handleGamePairPlayerList(game_day_id, CountInt.count1);
          setLoadingButtons(prev => {
            const updatedState = { ...prev };
            delete updatedState[player_two_id];
            return updatedState;
          });
          setShowPartnerModal(false);
        });
    },
    [dispatch],
  );
  const _handleSeparatePartner = useCallback(
    (game_day_id: string, player_id: string) => {
      setLoadingButtons(prev => ({ ...prev, [player_id]: true }));
      const apiParams = {
        game_day_id: game_day_id,
        player_id: player_id,
      };
      dispatch(deletePickupGamePartners(apiParams))
        .then(() => { })
        .finally(() => {
          _handleGamePairPlayerList(game_day_id, CountInt.count1);
          setLoadingButtons(prev => {
            const updatedState = { ...prev };
            delete updatedState[player_id];
            return updatedState;
          });
        });
    },
    [dispatch],
  );

  const renderItem = ({ item }: RenderProfileProps) => {
    const userDetails = {
      userName:
        item?.player_one_first_name +
        ' ' +
        item?.player_one_last_name +
        ' ' +
        item?.player_one_name_suffix,
      userId: item?.player_one_uuid,
      profileImage: item?.player_one_profile_image,
      ratings: `D: ${fixUserDuprRating(item?.player_one_rating_doubles)}  S: ${fixUserDuprRating(item?.player_one_rating_singles)}  SS: ${fixUserDuprRating(item?.player_one_rating_skinny_singles)}`,
    };
    const partnerUserDetails = {
      partnerUserName:
        item?.player_two_first_name +
        ' ' +
        item?.player_two_last_name +
        ' ' +
        item?.player_two_name_suffix,
      partnerUserId: item?.player_two_uuid,
      partnerProfileImage: item?.player_two_profile_image,
      partnerRatings: `D: ${fixUserDuprRating(item?.player_two_rating_doubles)}  S: ${fixUserDuprRating(item?.player_two_rating_singles)}  SS: ${fixUserDuprRating(item?.player_two_rating_skinny_singles)}`,
    };
    const isPartnerPlayerConnected =
      partnerUserDetails?.partnerUserId &&
        partnerUserDetails?.partnerUserId?.length > CountInt.count1
        ? true
        : false;

    return (
      <ProfileRatingCard
        disabledPlayerProfile={true}
        userDetails={userDetails}
        allowStatusChangeOption={true}
        buttonTitle={
          isPartnerPlayerConnected ? 'Buttons.SEPARATE' : 'Buttons.CONNECT'
        }
        onPressButton={() => {
          if (isPartnerPlayerConnected) {
            _handleSeparatePartner(gameDayId, item?.player_two_uuid);
          } else {
            setConnectPlayerInfo(item);
            setShowPartnerModal(true);
          }
        }}
        buttonIndicator={
          isPartnerPlayerConnected
            ? loadingButtons[item.player_two_uuid]
            : false
        }
        style={styles.playerContainerStyle}
        partnerUserDetails={partnerUserDetails}
        showPartnerPair={
          gamePlayerListInfo?.results.game_partner_type ===
          BracketBuilderEnum.PAIR
        }
        buttonRole={
          isPartnerPlayerConnected
            ? ButtonRole.transparentContainerYellow
            : ButtonRole.primary
        }
        statusButtonColor={isPartnerPlayerConnected ? Color.iris : Color.white}
      />
    );
  };
  const renderModalItem = ({ item }: RenderProfileProps) => {
    const userDetails = {
      userName:
        item?.player_one_first_name +
        ' ' +
        item?.player_one_last_name +
        ' ' +
        item?.player_one_name_suffix,
      gender: item?.player_one_gender,
      userId: item?.player_one_uuid,
      profileImage: item?.player_one_profile_image,
      ratings: `D: ${fixUserDuprRating(item?.player_one_rating_doubles)}  S: ${fixUserDuprRating(item?.player_one_rating_singles)}  SS: ${fixUserDuprRating(item?.player_one_rating_skinny_singles)}`,
    };
    const partnerUserDetails = {
      partnerUserName:
        item?.player_two_first_name +
        ' ' +
        item?.player_two_last_name +
        ' ' +
        item?.player_two_name_suffix,
      partnerUserId: item?.player_two_uuid,
      partnerProfileImage: item?.player_two_profile_image,
      partnerRatings: `D: ${fixUserDuprRating(item?.player_two_rating_doubles)}  S: ${fixUserDuprRating(item?.player_two_rating_singles)}  SS: ${fixUserDuprRating(item?.player_two_rating_skinny_singles)}`,
    };
    const isPartnerPlayerConnected =
      partnerUserDetails?.partnerUserId &&
        partnerUserDetails?.partnerUserId?.length > CountInt.count1
        ? true
        : false;
    return (
      <ProfileRatingCard
        disabledPlayerProfile={true}
        userDetails={userDetails}
        allowStatusChangeOption={true}
        buttonTitle={'Labels.setStatus.Select'}
        onPressButton={() => {
          if (isPartnerPlayerConnected) {
            setSelectedPairPlayerInfo(item);
            setShowPartnerModal(false);
            setTimeout(() => {
              setShowChangePartnerAlert(true);
            }, 200);
          } else if (connectPlayerInfo) {
            if (
              (formatID == CountInt.count1 &&
                playerGroupId == CountInt.count3 &&
                connectPlayerInfo.player_one_gender == userDetails?.gender)
            ) {
              setLastSelectedPartner(item?.player_one_uuid);
              setGenderAlert(true);
            } else {
              _handleOnSelectPartner(
                gameDayId,
                connectPlayerInfo?.player_one_uuid,
                item?.player_one_uuid,
              );
            }
          }
        }}
        buttonIndicator={loadingButtons[item.player_one_uuid]}
        style={styles.playerContainerStyle}
        partnerUserDetails={partnerUserDetails}
      />
    );
  };
  const onRefresh = () => {
    setRefreshing(true);
    if (gameDayId) {
      _handleGamePairPlayerList(gameDayId, CountInt.count1);
      setTimeout(() => {
        setRefreshing(false);
      }, Timeout.Timeout700);
    }
  };

  const modalListFilter = connectPlayerInfo
    ? gamePlayerListInfo?.results.list.filter(
      val => val?.player_one_uuid !== connectPlayerInfo?.player_one_uuid,
    )
    : [];

  const itemSeparatorComponent = () => (
    <View style={styles.itemSeparatorStyle} />
  );

  return (
    <CommonSafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Header
          goBack={() => goBack()}
          containerStyle={styles.headerStyle}
          titleStyle={styles.backTitleStyle}
          title="Buttons.BACK"
          disabledHeaderRight={false}
          activeOpacity={Opacity.opacity8}
        />
        {isPlayerListLoading ? (
          <ActivityIndicatorComponent
            withModal={false}
            visible={isPlayerListLoading}
          />
        ) : (
          <View style={styles.listWrapperContainer}>
            <Text
              content="Labels.brackets.connectPlayers"
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              lineHeight={Spacing.large3}
              style={styles.connectPlayerText}
            />
            <Text
              content="Labels.brackets.connectPlayersWithPartners"
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              lineHeight={Spacing.large2}
            />
            <FlatList
              extraData={gamePlayerListInfo?.results?.list ?? []}
              data={gamePlayerListInfo?.results?.list ?? []}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.playerList}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={Color.black}
                  colors={[Color.black]}
                />
              }
              ItemSeparatorComponent={itemSeparatorComponent}
            />
          </View>
        )}
        <Modal
          transparent
          visible={showPartnerModal}
          animationType={ANIMATION_TYPE.SLIDE}
          onRequestClose={() => setShowPartnerModal(false)}>
          <BlurView
            pointerEvents="box-none"
            style={[styles.blurViewStyle]}
            overlayColor={Color.blurBackground}
            blurType={BlurTypeEnum.LIGHT}
            blurAmount={Radius.radius15}
            reducedTransparencyFallbackColor={Color.white}
          />
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View style={styles.sheetHeader}>
                <Text
                  fontSize={FontSizes.fontMedium3}
                  fontFamily={Fonts.workSansSemiBold}
                  content={t('Labels.brackets.connectPlayerPartner', {
                    playerName: connectPlayerInfo?.player_one_first_name ?? '',
                  })}
                  style={styles.modalHeaderText}
                  numberOfLines={CountInt.count1}
                />
                <TouchableOpacity
                  onPress={() => setShowPartnerModal(false)}
                  activeOpacity={Opacity.opacity8}>
                  <CrossIcon
                    height={Height.height24}
                    width={Width.width24}
                    color={Color.black}
                  />
                </TouchableOpacity>
              </View>
              <FlatList
                extraData={modalListFilter ?? []}
                data={modalListFilter ?? []}
                keyExtractor={(_, index) => index.toString()}
                renderItem={renderModalItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.modalPlayerListStyle]}
                ItemSeparatorComponent={itemSeparatorComponent}
              />
            </View>

            <CommonAlertModal
              showBlurBackground
              isSheetVisible={genderAlert}
              setSheetVisible={setGenderAlert}
              onPressFilledButton={() => {
                setGenderAlert(false);
                _handleOnSelectPartner(
                  gameDayId,
                  connectPlayerInfo?.player_one_uuid,
                  lastSelectedPartner,
                );
              }}
              onPressTransparentButton={() => {
                setGenderAlert(false);
              }}
              filledButtonTitle={'Buttons.CONTINUE'}
              transparentButtonTitle="Buttons.CANCEL"
              buttonDirection={FlexDirection.row}
              content="Alert.genderAlert"
              contentStyle={styles.contentTextStyle}
              modalContainerStyle={styles.alertBoxContainer}>
            </CommonAlertModal>
          </View>
        </Modal>
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={showChangePartnerAlert}
          setSheetVisible={setShowChangePartnerAlert}
          onPressFilledButton={() => {
            setShowChangePartnerAlert(false);
            setTimeout(() => {
              if (connectPlayerInfo && selectedPairPlayerInfo) {
                _handleOnSelectPartner(
                  gameDayId,
                  connectPlayerInfo?.player_one_uuid,
                  selectedPairPlayerInfo?.player_one_uuid,
                );
              }
            }, Timeout.timeout200);
          }}
          onPressTransparentButton={() => {
            setShowChangePartnerAlert(false);
          }}
          filledButtonTitle={'Buttons.MOVE'}
          transparentButtonTitle="Buttons.NO"
          buttonDirection={FlexDirection.row}
          content="Alert.changePartner"
          contentStyle={styles.contentTextStyle}
          modalContainerStyle={styles.alertBoxContainer}>
          <Text
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.interRegular}
            content={t('Alert.changePartnerDescription', {
              selectedPlayerOne:
                selectedPairPlayerInfo?.player_one_first_name +
                ' ' +
                selectedPairPlayerInfo?.player_one_last_name,
              selectedPlayerTwo:
                selectedPairPlayerInfo?.player_two_first_name +
                ' ' +
                selectedPairPlayerInfo?.player_two_last_name,
              connectPlayerOne:
                connectPlayerInfo?.player_one_first_name +
                ' ' +
                connectPlayerInfo?.player_one_last_name,
            })}
            lineHeight={Spacing.large3}
          />
        </CommonAlertModal>
      </View>
    </CommonSafeAreaView>
  );
};

export default ConnectPartners;
