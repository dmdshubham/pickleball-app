/* eslint-disable complexity */
import { ArrowCircleLeft, ArrowCircleRight, CalendarImg } from '@assets/images';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Height,
  IconSize,
  Opacity,
  Percentages,
  Spacing,
  Width,
} from '@constants/common';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { HeaderProps } from '../type';
import { createStyles } from './style';
import { TabId } from '@screens/BracketBuilder/types';
import { BracketBuilderEnum } from '@enums/ENUM';
import ArrowRightIcon from '@assets/images/ArrowRightIcon';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import DuprIcon from '@assets/images/duprIcon';
import { rw } from '@utils/commonUtils';
import Button from '@components/Button';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { get } from 'lodash';
import { GetPickupGameTypes } from '../../../../../types/common';

const TabWithIconAndCalendar: React.FC<HeaderProps> = ({
  datetime,
  tabs,
  onTabPress,
  activeTabId,
  containerStyle,
  onPressDate,
  disabled,
  onPressLeftArrow,
  onPressRightArrow,
  disabledLeftArrow,
  disabledRightArrow,
  onPressInvite,
  gameFormatId,
  isOptIn,
  poolsCreated,
  isOrganiser,
  playerCount,
  hideTabs = false,
  isCountInDuprRatings,
  isShowConnectPartner,
  onPressConnectPartner,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { pickupGameData } = useGetPickupGameDetails();
  const pickupGameInfo: GetPickupGameTypes | null = get(
    pickupGameData,
    'pickup_game',
    null,
  );

  const tabsLength = tabs?.length;

  return (
    <>
      <View style={containerStyle}>
        {isCountInDuprRatings ? (
          <View style={[styles.rowFlex]}>
            <Text
              fontFamily={Fonts.interRegular}
              fontSize={rw(FontSizes.fontSmall3)}
              lineHeight={Spacing.large3}
              content={'Labels.brackets.matchResultsDUPR'}
            />
            <DuprIcon />
          </View>
        ) : null}
        {datetime && (
          <View style={styles.rowContainerStyle}>
            {!disabled && (
              <TouchableOpacity
                activeOpacity={Opacity.opacity8}
                onPress={() => onPressLeftArrow && onPressLeftArrow()}
                disabled={disabledLeftArrow}>
                <ArrowCircleLeft
                  RectStroke={
                    disabledLeftArrow ? Color.lightSilver : theme.colors.primary
                  }
                  pathFill={theme.colors.iconColor}
                  width={IconSize.iconSize40}
                  height={IconSize.iconSize40}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              activeOpacity={Opacity.opacity8}
              disabled={disabled}
              style={[styles.dateContainer, disabled && styles.buttonWidth]}
              onPress={onPressDate}>
              <CalendarImg
                color={theme.colors.primary}
                height={Height.height20}
                width={Width.width20}
              />
              <Text
                content={datetime}
                fontFamily={Fonts.workSansMedium}
                style={styles.dateText}
              />
            </TouchableOpacity>
            {!disabled && (
              <TouchableOpacity
                onPress={() => onPressRightArrow && onPressRightArrow()}
                disabled={disabledRightArrow}
                activeOpacity={Opacity.opacity8}>
                <ArrowCircleRight
                  pathFill={theme.colors.iconColor}
                  RectStroke={
                    disabledRightArrow
                      ? Color.lightSilver
                      : theme.colors.primary
                  }
                  width={IconSize.iconSize40}
                  height={IconSize.iconSize40}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
        {!hideTabs && (
          <View
            style={[
              styles.tabsContainer,
              tabs?.length === CountInt.count1 && styles.singleTabContainer,
            ]}>
            {tabs?.map(tab => (
              <TouchableOpacity
                activeOpacity={Opacity.opacity8}
                key={tab.id}
                style={[
                  styles.tab,
                  activeTabId === tab.id && styles.activeTab,
                  tab.id === BracketBuilderEnum.INVITE &&
                    styles.inviteTabButton,
                  {
                    width:
                      tab.id === BracketBuilderEnum.INVITE
                        ? null
                        : tabs?.length === CountInt.count1
                          ? Percentages.hundred
                          : `${Height.height95 / tabsLength}%`,
                  },
                ]}
                onPress={() => {
                  if (tab.id === BracketBuilderEnum.INVITE) {
                    onPressInvite && onPressInvite();
                  } else {
                    onTabPress(tab?.id as TabId);
                  }
                }}>
                {tab.icon && (
                  <View
                    style={
                      tab.id === BracketBuilderEnum.INVITE
                        ? styles.plusIconBackground
                        : {}
                    }>
                    {React.cloneElement(tab.icon, {
                      height: Height.height24,
                      width: Width.width26,
                      color:
                        activeTabId === tab.id
                          ? Color.white
                          : Color.chineseBlack,
                    })}
                  </View>
                )}
                <Text
                  content={
                    tab.label == BracketBuilderEnum.POOLS_TAB
                      ? gameFormatId == CountInt.count2 ||
                        gameFormatId == CountInt.count1
                        ? tab.label
                        : BracketBuilderEnum.COURTS_TAB
                      : tab.label
                  }
                  style={[
                    styles.tabLabel,
                    activeTabId === tab.id && styles.activeTabLabel,
                    tab.id === BracketBuilderEnum.INVITE &&
                      styles.inviteTextLabel,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
        {activeTabId === BracketBuilderEnum.POOLS && poolsCreated && (
          <TouchableOpacity
            style={styles.goToTextStyle}
            onPress={() => onTabPress(BracketBuilderEnum.MATCHES)}>
            <Text
              content={'Labels.brackets.goToMatches'}
              style={styles.playSettingLabel}
            />
            <ArrowRightIcon color={theme.colors.primary} />
          </TouchableOpacity>
        )}
        {pickupGameInfo?.stop_recurring && (
          <View style={styles.pausedGameStyle}>
            <Text
              fontSize={FontSizes.fontSmall4}
              fontFamily={Fonts.interRegular}
              content={'Labels.brackets.theGameIsPaused'}
              lineHeight={Spacing.large2}
              color={Color.gameStatusOrange}
            />
          </View>
        )}
      </View>
      {activeTabId === BracketBuilderEnum.PLAYERS &&
        isOptIn &&
        isOrganiser &&
        isShowConnectPartner && (
          <Button
            onPress={onPressConnectPartner}
            style={styles.connectPartnerButton}
            title="Buttons.CONNECT_PARTNERS"
            width={Percentages.hundred}
            role={ButtonRole.primary}
            activeOpacity={Opacity.opacity8}
          />
        )}
      {activeTabId === BracketBuilderEnum.PLAYERS && isOptIn && isOrganiser && (
        <>
          {(
            gameFormatId === CountInt.count2 ||
            gameFormatId === CountInt.count3 ||
            gameFormatId === CountInt.count4 ||
            gameFormatId === CountInt.count6
              ? playerCount < CountInt.count2
              : playerCount < CountInt.count4
          ) ? null : (
            <TouchableOpacity
              key={playerCount}
              style={styles.goToTextStyle}
              onPress={() => onTabPress(BracketBuilderEnum.POOLS)}>
              <Text
                content={t('Labels.brackets.startPlaySetting', {
                  pools:
                    gameFormatId === CountInt.count2 ||
                    gameFormatId === CountInt.count1
                      ? `${BracketBuilderEnum.POOLS}`
                      : `${BracketBuilderEnum.COURTS}`,
                })}
                style={styles.playSettingLabel}
              />
              <ArrowRightIcon color={Color.iris} />
            </TouchableOpacity>
          )}
        </>
      )}
    </>
  );
};

export default TabWithIconAndCalendar;
