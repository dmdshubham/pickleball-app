import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native-gesture-handler';
import Card from '@components/BracketBuilder/UI/PickupPickleball/card';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { getGreeting } from '@utils/commonUtils';
import { BracketBuilderEnum } from '@enums/ENUM';
import * as screens from '@constants/screens';
import {
  pickupPickleball,
  schedulePickupGames,
  // recordGameFormats,
} from '../../data/DummyDataList';
import { bracketBuilderStyles } from './styles';
import { goBack, navigate, replace } from '@utils/navUtils';
import { PickupCardItemProps, PickupGameFormatListProps } from './types';
import { ArrowLeft, PickupPickleball } from '@assets/images';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import ComingSoonModal from '@components/ComingSoonModal';
import SignUpModal from '@components/SignUpModal';
import { isGuestUser } from '@utils/authRoles';
import { unAuthUser } from '@redux/reducers/authRoles';
import TouchableOpacity from '@components/Touchable';
import { Labels } from '@constants/labels';

const BracketBuilder = () => {
  const { t } = useTranslation();
  const listformatData = useRef<PickupGameFormatListProps[]>();
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const isGuestLogin = isGuestUser();
  const dispatch = useDispatch();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const handlePress = (item: PickupCardItemProps) => {
    if (isGuestLogin) {
      setShowGuestModal(true);
      return;
    }
    switch (item?.title) {
      case BracketBuilderEnum.MY_PICKUP_GAMES:
        navigate(screens.MY_GAMES);
        break;
      case BracketBuilderEnum.RECORD_A_GAME:
        //TODO: UNCOMMENT AFTER THE API IS READY FROM THE BE SIDE.
        // navigate(screens.SELECT_FORMAT, {
        //   pickupGameOption: BracketBuilderEnum.RECORD_A_GAME,
        //   listFormatData: recordGameFormats,
        // });
        setShowComingSoonModal(true);
        break;
      case BracketBuilderEnum.CREATE_AND_PLAY:
        //TODO: UNCOMMENT AFTER THE API IS READY FROM THE BE SIDE.
        navigate(screens.SELECT_FORMAT, {
          pickupGameOption: BracketBuilderEnum.CREATE_AND_PLAY,
          listFormatData: schedulePickupGames,
        });
        break;
      case BracketBuilderEnum.SCHEDULE_PICKUP_GAME:
        navigate(screens.SELECT_FORMAT, {
          pickupGameOption: BracketBuilderEnum.SCHEDULE_PICKUP_GAME,
          listFormatData: schedulePickupGames,
          // listFormatData: pickupGameFormat, // TODO : Remove API response for now and add static data
        });
        break;
      case BracketBuilderEnum.SCHEDULE_TRAINING_SESSION:
        setShowComingSoonModal(true);
        break;
      case BracketBuilderEnum.SEARCH_PUBLIC_GAME:
        navigate(screens.GAME_FEED, {
          screen: screens.EXPLORE_FEED,
          params: {
            tabName: Labels.exploreScreen.Games,
          },
        });

        break;
      default:
        break;
    }
  };

  const handleNavigateSignup = () => {
    setShowGuestModal(false);
    replace(screens.LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View style={bracketBuilderStyles.wrapper}>
        <View>
          <TouchableOpacity
            style={bracketBuilderStyles.backPosition}
            onPress={goBack}>
            <ArrowLeft color={Color.white} />
          </TouchableOpacity>
          <View style={bracketBuilderStyles.greetingContainer}>
            <Text
              content={`${getGreeting()},`}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontLarge2}
              color={Color.white}
            />
            {userData?.first_name ? (
              <Text
                content={`${userData?.first_name}!`}
                fontFamily={Fonts.workSansSemiBold}
                fontSize={FontSizes.fontLarge2}
                color={Color.white}
              />
            ) : null}
          </View>
          <View style={bracketBuilderStyles.imageContainer}>
            <PickupPickleball />
          </View>
        </View>
        <FlatList
          contentContainerStyle={bracketBuilderStyles.cardContainerStyle}
          showsVerticalScrollIndicator={false}
          data={pickupPickleball}
          renderItem={({ item }) => (
            <Card data={item} handlePress={() => handlePress(item)} />
          )}
          keyExtractor={(_, index) => index?.toString()}
          ItemSeparatorComponent={() => (
            <View style={bracketBuilderStyles.saperatorHeight} />
          )}
        />
      </View>
      <ComingSoonModal
        onRequestClose={() => setShowComingSoonModal(false)}
        visible={showComingSoonModal}
      />
      {showGuestModal ? (
        <SignUpModal
          handleClose={() => setShowGuestModal(false)}
          handleSignUp={() => handleNavigateSignup()}
        />
      ) : null}
    </CommonSafeAreaView>
  );
};

export default BracketBuilder;
