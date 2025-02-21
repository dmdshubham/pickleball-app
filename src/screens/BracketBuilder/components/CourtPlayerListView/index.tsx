import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Color } from '@constants/common';
import Text from '@components/Text';
import { styles } from './styles';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PlayerDragIcon from '@assets/images/playerDragIcon';
import { CourtPlayerListViewProps } from './types';

const CourtPlayerListView = ({
  item,
  drag,
  isActive,
}: CourtPlayerListViewProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.playerContainer,
        {
          backgroundColor: isActive ? Color.spanishGrayMedium : Color.greyDark,
        },
      ]}
      onLongPress={drag}>
      <View style={styles.playerNameContainer}>
        <TouchableOpacity style={styles.dragIconView} onPressIn={drag}>
          <PlayerDragIcon />
        </TouchableOpacity>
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
      <Text style={styles.optOutText} content={'Labels.brackets.optOut'} />
    </TouchableOpacity>
  );
};

export default CourtPlayerListView;
