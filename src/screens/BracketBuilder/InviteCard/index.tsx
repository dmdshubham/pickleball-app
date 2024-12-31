import { Image, View } from 'react-native';
import { t } from 'i18next';

import Text from '@components/Text';
import { rf } from '@utils/commonUtils';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Percentages,
  ResizeMode,
  Thickness,
} from '@constants/common';
import { CheckMarkLime, CrossIcon, UsersIcon } from '@assets/images';
import { InviteGameCardProps } from '../types';
import { bracketBuilderStyles, inviteCardStyles } from '../styles';
import Button from '@components/Button';

const BracketsInviteCard = ({
  tournamentName,
  gameFormat,
  age = '',
  players = CountInt.count0,
  gameLevel = '',
  inviterName = '',
  inviterUserImg,
}: InviteGameCardProps) => {
  return (
    <View style={bracketBuilderStyles.gameCard}>
      <View style={inviteCardStyles.inviterUserWrapper}>
        <Image
          resizeMode={ResizeMode.contain}
          style={inviteCardStyles.inviterUserImage}
          source={{ uri: inviterUserImg }}
        />
        <View>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            fontFamily={Fonts.workSansMedium}
            content={inviterName}
            color={Color.white}
            style={inviteCardStyles.inviterNameText}
          />
          <Text
            fontSize={rf(FontSizes.fontSmall2)}
            fontFamily={Fonts.workSansRegular}
            content={'Labels.brackets.invitesYouToPlay'}
            color={Color.white}
          />
        </View>
      </View>
      <Text
        fontSize={rf(FontSizes.fontMedium5)}
        fontFamily={Fonts.workSansMedium}
        content={tournamentName}
        color={Color.white}
        style={bracketBuilderStyles.inviteCardTitleText}
      />
      <Text
        fontSize={rf(FontSizes.fontMedium3)}
        fontFamily={Fonts.workSansRegular}
        content={gameFormat}
        color={Color.white}
      />
      <View style={bracketBuilderStyles.ageAndLevelTextWrapper}>
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.age'}
          additionalText={age}
          color={Color.white}
        />
        <View style={bracketBuilderStyles.centerDot} />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={'Labels.brackets.MD'}
          additionalText={gameLevel}
          color={Color.white}
        />
      </View>
      <View style={bracketBuilderStyles.playersRowContainer}>
        <UsersIcon />
        <Text
          fontSize={rf(FontSizes.fontMedium3)}
          fontFamily={Fonts.workSansRegular}
          content={String(players)}
          additionalText={t('Labels.brackets.players')}
          color={Color.white}
          style={bracketBuilderStyles.gameCardPlayersText}
        />
      </View>
      <View style={inviteCardStyles.buttonRowContainer}>
        <Button
          onPress={() => {}}
          role={ButtonRole.default}
          color={Color.arcticLime}
          style={inviteCardStyles.buttonDecline}
          title={'Buttons.DECLINE'}
          fontSize={rf(FontSizes.fontMedium3)}
          width={Percentages.percent45}
          titleStyle={inviteCardStyles.declineButtonTitle}
          sideImageComponent={<CrossIcon />}
        />
        <Button
          onPress={() => {}}
          role={ButtonRole.primary}
          color={Color.transparent}
          title={'Buttons.ACCEPT'}
          width={Percentages.percent45}
          titleStyle={inviteCardStyles.accecptButtonTitleStyle}
          sideImageComponent={
            <CheckMarkLime
              strokColor={Color.black}
              strokeWidth={Thickness.small2}
            />
          }
        />
      </View>
    </View>
  );
};

export default BracketsInviteCard;
