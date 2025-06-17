import { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { Fonts, FontSizes, Spacing } from '@constants/common';
import Text from '@components/Text';
import NotificationToggle from '../components/NotificationToggle';
import { notificationSettingsListData } from '../../../data/DummyDataList';
import { notificationSettingStyles } from '../styles';
import useNotificationPreference from '@redux/hooks/useNotificationPreference';

export interface NotificationPreferencePayload {
  chats: boolean;
  game_requests: boolean;
  game_day_invites: boolean;
  game_day_reminders: boolean;
  game_day_updates: boolean;
  pending_scores: boolean;
  score_entries: boolean;
}

export type NotificationPreferenceKey = keyof NotificationPreferencePayload;

export interface NotificationSettingListProps {
  id: number;
  title: string;
  isToggled: boolean;
  key: NotificationPreferenceKey;
}

const NotificationsSettings = () => {
  const [settingsListData, setSettingsListData] = useState<NotificationSettingListProps[]>(
    notificationSettingsListData
  );

  const {
    handleUpdateNotificationPreference,
    handleFetchNotificationPreference,
    notificationPrefData,
  } = useNotificationPreference();

  const handleToggle = (id: number) => {
    const updatedList = settingsListData.map(item =>
      item.id === id ? { ...item, isToggled: !item.isToggled } : item
    );

    setSettingsListData(updatedList);

    const updatedPreferences: NotificationPreferencePayload = updatedList.reduce(
      (acc, item) => {
        acc[item.key] = item.isToggled;
        return acc;
      },
      {} as NotificationPreferencePayload
    );

    handleUpdateNotificationPreference(updatedPreferences);
  };

  useEffect(() => {
    handleFetchNotificationPreference();
  }, []);

  useEffect(() => {
    if (notificationPrefData) {
      const updatedList = notificationSettingsListData.map(item => ({
        ...item,
        isToggled: notificationPrefData[item.key] ?? false,
      }));
      setSettingsListData(updatedList);
    }
  }, [notificationPrefData]);

  return (
    <CommonSafeAreaView style={notificationSettingStyles.safeArea}>
      <Header
        containerStyle={notificationSettingStyles.headerStyle}
        isShowLeftArrow
        goBack={goBack}
        title="Buttons.BACK"
      />
      <View style={notificationSettingStyles.container}>
        <Text
          content="Labels.notification.notificationSettings"
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium3}
          lineHeight={Spacing.large3}
          style={notificationSettingStyles.titleStyle}
        />
        <FlatList
          data={settingsListData}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <NotificationToggle
              title={item.title}
              onChangeToggle={() => handleToggle(item.id)}
              isToggled={item.isToggled}
            />
          )}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default NotificationsSettings;
