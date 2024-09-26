import Header from '@components/Header';
import { SafeAreaView, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import RenderAccountSettings from './RenderAccountSettings';
import Mail from '@assets/images/mail';
import { Phone } from '@assets/images';
import LockYellow from '@assets/images/lockYellow';
import { Labels } from '@constants/labels';

export const AccountSettingList = [
  { icon: <Mail />, itemName: Labels.myAccount.emailAddress },
  { icon: <Phone />, itemName: Labels.myAccount.changePhone },
  { icon: <LockYellow />, itemName: Labels.myAccount.changePassword },
];

interface AccountProps {
  title: string;
  handleGoBack: () => void;
}

const Account = ({
  title,
  handleGoBack,
  handleAccountSetting,
}: AccountProps) => {
  return (
    <View>
      <SafeAreaView />
      <Header title={title} goBack={handleGoBack} />
      <FlatList
        data={AccountSettingList}
        renderItem={({ item }) =>
          RenderAccountSettings({ item, handleAccountSetting })
        }
      />
    </View>
  );
};

export default Account;
