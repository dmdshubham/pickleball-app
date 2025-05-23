import { useState } from 'react';
import { View, FlatList } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { Fonts, FontSizes, Spacing } from '@constants/common';
import Text from '@components/Text';
import NotificationToggle from '../components/NotificationToggle';
import { notificationSettingsListData } from '../../../data/DummyDataList';
import { notificationSettingStyles } from '../styles';

interface NotificationSettingListProps {
  id: number;
  title: string;
  isToggled: boolean;
  key: string;
}

const NotificationsSettings = () => {
  const [settingsListData, setSettingsListData] = useState<
    NotificationSettingListProps[]
  >(notificationSettingsListData);

  const handleToggle = (id: number) => {
    setSettingsListData(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updated = { ...item, isToggled: !item.isToggled };
          //TODO: TRIGGER API CALL HERE
          return updated;
        }
        return item;
      }),
    );
  };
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
          keyExtractor={(_, index) => index?.toString()}
          renderItem={({ item, index }) => (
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
