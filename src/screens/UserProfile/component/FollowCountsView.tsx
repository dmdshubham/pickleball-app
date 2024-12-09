import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { FollowCountsViewProps } from './types';
import { FOLLOWERS_TAB, FOLLOWING_TAB, GAMES_TAB } from '@constants/screens';

const FollowCountsView = ({ data, onClickDetail }: FollowCountsViewProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.followerContainer}>
      <TouchableOpacity
        onPress={() => onClickDetail(GAMES_TAB)}
        style={styles.followerBoxView}>
        <Text content={data?.matches} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.matches')}
          style={styles.followerLabel}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => onClickDetail(FOLLOWERS_TAB)}
        style={styles.followerBoxView}>
        <Text content={data?.followers_count} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.followers')}
          style={styles.followerLabel}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => onClickDetail(FOLLOWING_TAB)}
        style={styles.followerBoxView}>
        <Text content={data?.following_count} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.following')}
          style={styles.followerLabel}
        />
      </TouchableOpacity>
    </View>
  );
};

export default FollowCountsView;
