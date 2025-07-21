import React from 'react';
import { View, StatusBar } from 'react-native';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { checkIsLoginUser } from '@utils/commonUtils';
import { useRoute } from '@react-navigation/native';
import UserTopTab from './UserTopTab';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const UserProfileFollowerList = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { userId, initialTab, userName } = route.params;

  return (
    <CommonSafeAreaView>
      <StatusBar backgroundColor={Color.chineseBlack} />
      <View style={styles.container}>
        <Header
          goBack={() => goBack()}
          title={
            checkIsLoginUser(userId) ? t('Labels.contacts.myProfile') : userName
          }
          titleStyle={styles.headerTitle}
          disabledHeaderRight={false}
        />
        <UserTopTab initialTab={initialTab} userId={userId} />
      </View>
    </CommonSafeAreaView>
  );
};

export default UserProfileFollowerList;
