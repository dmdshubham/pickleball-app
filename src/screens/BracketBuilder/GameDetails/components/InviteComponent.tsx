import Button from '@components/Button';
import Text from '@components/Text';
import { View } from 'react-native';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { CrossIcon } from '@assets/images';
import CheckYellow from '@assets/images/checkYellow';
import { createGameInfoStyles } from '../styles';
import { InvitationComponentTypeProps } from '@screens/BracketBuilder/types';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface PublicInviteComponentProps {
  onPressAccept: () => void;
  acceptInviteLoading?: boolean;
}

const InvitationRequestComponent = ({
  onPressAccept,
  onPressDecline,
}: InvitationComponentTypeProps) => {
  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);
  return (
    <View style={GameInfoStyles.inviteContainer}>
      <Text
        lineHeight={Spacing.large3}
        fontFamily={Fonts.interRegular}
        fontSize={FontSizes.fontMedium1}
        content="Labels.brackets.youHaveBeenInvited"
      />
      <View style={GameInfoStyles.buttonRowWrapper}>
        <Button
          sideImageComponent={<CrossIcon />}
          titleStyle={GameInfoStyles.inviteButtonTextStyle}
          width={Percentages.percent48}
          title="Buttons.DECLINE"
          role={ButtonRole.transparentContainerYellow}
          onPress={onPressDecline}
          activeOpacity={Opacity.opacity8}
        />
        <Button
          sideImageComponent={<CheckYellow color={Color.white} />}
          width={Percentages.percent48}
          titleStyle={GameInfoStyles.inviteButtonTextStyle}
          color={Color.white}
          title="Buttons.ACCEPT"
          role={ButtonRole.primary}
          onPress={onPressAccept}
          activeOpacity={Opacity.opacity8}
        />
      </View>
    </View>
  );
};
const PublicInviteComponent = ({
  onPressAccept,
  acceptInviteLoading,
}: PublicInviteComponentProps) => {
  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);
  const styles = createStyles(theme);
  return (
    <View style={GameInfoStyles.inviteContainer}>
      <Text
        lineHeight={Spacing.large3}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        content="Labels.brackets.wantToPlayPublicGame"
      />
      <Button
        sideImageComponent={
          acceptInviteLoading ? null : <CheckYellow color={Color.white} />
        }
        titleStyle={GameInfoStyles.inviteButtonTextStyle}
        color={Color.white}
        title="Buttons.I_WANT_TO_PLAY"
        role={ButtonRole.primary}
        onPress={onPressAccept}
        activeOpacity={Opacity.opacity8}
        style={styles.wantToPlayButton}
        showLoadingIndicator
        loading={acceptInviteLoading}
      />
    </View>
  );
};
const GameStartedComponent = () => {
  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);
  const styles = createStyles(theme);
  return (
    <View style={GameInfoStyles.inviteContainer}>
      <Text
        lineHeight={Spacing.large3}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
        content="Labels.brackets.canNotJoinThisGame"
      />
    </View>
  );
};

export {
  InvitationRequestComponent,
  PublicInviteComponent,
  GameStartedComponent,
};
