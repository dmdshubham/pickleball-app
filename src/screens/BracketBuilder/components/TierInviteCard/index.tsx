import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { View } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { ClockTime } from '@assets/images';
import Button from '@components/Button';
import { t } from 'i18next';

interface TierInviteCardProps {
  tierNumber: string;
  timeToStart?: string;
  numOfGroupsAndMembers?: string;
  withIcon?: boolean;
  isMultipleButtons?: boolean;
  onPressManageInvites: () => void;
  onPressInviteTime?: () => void;
  isShowInviteTimeButton?: boolean;
}

const TierInviteCard = ({
  tierNumber,
  timeToStart,
  numOfGroupsAndMembers,
  withIcon = true,
  isMultipleButtons = true,
  onPressInviteTime,
  onPressManageInvites,
  isShowInviteTimeButton,
}: TierInviteCardProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.inviteCardContainer}>
      <Text
        content={t('Labels.brackets.tierNumber', {
          tierNumber: tierNumber,
        })}
        lineHeight={Spacing.large3}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
      />
      {timeToStart && (
        <View style={styles.firstTextWrapper}>
          {withIcon && isShowInviteTimeButton && (
            <ClockTime fill={Color.greyDim} color={Color.white} />
          )}
          <Text
            content={timeToStart}
            lineHeight={Spacing.large2}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontSmall4}
            style={withIcon ? styles.firstTextStyle : {}}
          />
        </View>
      )}
      {numOfGroupsAndMembers && (
        <Text
          content={numOfGroupsAndMembers}
          lineHeight={Spacing.large2}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontSmall4}
          style={styles.descriptionInviteCard}
        />
      )}
      <View
        style={
          isMultipleButtons && isShowInviteTimeButton
            ? styles.buttonWrapper
            : styles.buttonContainer
        }>
        {isMultipleButtons && isShowInviteTimeButton && (
          <Button
            activeOpacity={Opacity.opacity7}
            width={Percentages.percent48}
            onPress={() => onPressInviteTime && onPressInviteTime()}
            title="Buttons.INVITE_TIME"
            role={ButtonRole.transparentContainerYellow}
            titleStyle={styles.buttonText}
            style={styles.buttonStyle}
          />
        )}
        <Button
          activeOpacity={Opacity.opacity7}
          width={
            isMultipleButtons && isShowInviteTimeButton
              ? Percentages.percent48
              : Percentages.hundred
          }
          onPress={onPressManageInvites}
          role={ButtonRole.transparentContainerYellow}
          title="Buttons.MANAGE_INVITES"
          titleStyle={styles.buttonText}
          style={styles.buttonStyle}
        />
      </View>
    </View>
  );
};

export default TierInviteCard;
