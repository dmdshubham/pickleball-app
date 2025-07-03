import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Color } from '@constants/common';
import Text from '@components/Text';
import { createCourtPlayerListStyles } from './styles';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PlayerDragIcon from '@assets/images/playerDragIcon';
import { CourtPlayerListViewProps } from './types';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtPlayerListView = ({
  item,
  drag,
  isActive,
  optOutUser,
  hideDragOption,
  hideOptOutOption,
}: CourtPlayerListViewProps) => {
  const { theme } = useTheme();
  const styles = createCourtPlayerListStyles(theme);
  return (
    <View
      style={[
        styles.playerContainer,
        {
          backgroundColor: isActive ? Color.spanishGrayMedium : theme.colors.cardBackground,
        },
      ]}>
      <View style={styles.playerNameContainer}>
        {hideDragOption ? (
          <View />
        ) : (
          <TouchableOpacity style={styles.dragIconView} onPressIn={drag}>
            <PlayerDragIcon />
          </TouchableOpacity>
        )}
        {item?.players ? (
          <View>
            {item?.players?.map(i => {
              return (
                <View style={styles.playerNameContainer}>
                  <Image
                    source={CHAT_USER_DEFAULT_PIC}
                    style={styles.profileImageView}
                  />
                  <Text style={styles.playerNumText} content={i.name} />
                </View>
              );
            })}
          </View>
        ) : (
          <>
            <Text style={styles.playerCount} content={String(item.number)} />
            <Image
              source={
                item?.profile_image
                  ? { uri: item?.profile_image }
                  : CHAT_USER_DEFAULT_PIC
              }
              style={styles.profileImageView}
            />
            <Text
              style={[styles.playerNumText, { width: 185 }]}
              content={item?.firstName + ' ' + item?.lastName}
            />
          </>
        )}
      </View>
      {!hideOptOutOption ? (
        <TouchableOpacity onPress={() => optOutUser()}>
          <Text style={styles.optOutText} content={'Labels.brackets.optOut'} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default CourtPlayerListView;
