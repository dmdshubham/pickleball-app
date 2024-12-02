import React from 'react';
import { FlatList, View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import EmptyStateComponent from './EmptyStateComponent';
import { Location_marker, PaddleLocked } from '@assets/images';
import { Fonts, FontSizes, ResizeMode } from '@constants/common';
import { UserPaddleListProps } from './types';

const UserPaddleList = ({ paddleData, onPressPaddle }: UserPaddleListProps) => {
  const { t } = useTranslation();

  const renderPaddleList = ({ item }: any) => {
    return (
      <View style={styles.paddleContainer}>
        {item.is_disabled ? (
          <PaddleLocked style={styles.paddleIcon} />
        ) : (
          <Image
            source={{ uri: item.image }}
            style={styles.paddleIcon}
            resizeMode={ResizeMode.contain}
          />
        )}
        {!item.is_disabled ? (
          <TouchableOpacity
            style={styles.locationView}
            onPress={() => onPressPaddle(item)}>
            <Location_marker />
            <Text
              content={item.name}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              style={styles.address}
              numberOfLines={1}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    );
  };

  return (
    <FlatList
      key="paddles"
      data={paddleData}
      extraData={paddleData}
      renderItem={renderPaddleList}
      numColumns={2}
      keyExtractor={(item, index) => index.toString()}
      contentContainerStyle={styles.listContainer}
      scrollEnabled={false}
      columnWrapperStyle={styles.columnView}
      ListEmptyComponent={() => (
        <EmptyStateComponent text={t('Labels.contacts.emptyPaddlesText')} />
      )}
    />
  );
};

export default UserPaddleList;
