import Header from '@components/Header';
import { FlatList } from 'react-native-gesture-handler';
import RenderAccountSettings from './RenderAccountSettings';
import Mail from '@assets/images/mail';
import { Phone } from '@assets/images';
import LockYellow from '@assets/images/lockYellow';
import { goBack, navigate } from '@utils/navUtils';
import {
  CHANGE_EMAIL,
  CHANGE_PASSWORD,
  SELECT_LANGUAGE,
} from '@constants/screens';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Language from '@assets/images/language';

export const AccountSettingList = [
  { icon: <Mail />, itemName: 'Labels.myAccount.emailAddress' },
  { icon: <Phone />, itemName: 'Labels.myAccount.changePhone' },
  { icon: <LockYellow />, itemName: 'Labels.myAccount.changePassword' },
  { icon: <Language />, itemName: 'Labels.myAccount.selectLanguage' },
  { icon: <LockYellow />, itemName: 'Labels.myAccount.deleteYourAccount' },
];

const Account = () => {
  const handleAccountSetting = (itemName: string) => {
    switch (itemName) {
      case 'Labels.myAccount.emailAddress':
        navigate(CHANGE_EMAIL);
        break;
      case 'Labels.myAccount.changePassword':
        navigate(CHANGE_PASSWORD);
        break;
      case 'Labels.myAccount.selectLanguage':
        navigate(SELECT_LANGUAGE);
        break;
    }
  };
  return (
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.account'} goBack={goBack} />
      <FlatList
        data={AccountSettingList}
        renderItem={({ item }) =>
          RenderAccountSettings({ item, handleAccountSetting })
        }
      />
    </CommonSafeAreaView>
  );
};

export default Account;
