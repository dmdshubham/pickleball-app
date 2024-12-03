import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { useTranslation } from 'react-i18next';
import { FollowCountsViewProps } from './types';

const FollowCountsView = ({ data }: FollowCountsViewProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.followerContainer}>
      <View style={styles.followerBoxView}>
        <Text content={data?.matches} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.matches')}
          style={styles.followerLabel}
        />
      </View>
      <View style={styles.followerBoxView}>
        <Text content={data?.followers_count} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.followers')}
          style={styles.followerLabel}
        />
      </View>
      <View style={styles.followerBoxView}>
        <Text content={data?.following_count} style={styles.followerNumber} />
        <Text
          content={t('Labels.contacts.following')}
          style={styles.followerLabel}
        />
      </View>
    </View>
  );
};

export default FollowCountsView;
