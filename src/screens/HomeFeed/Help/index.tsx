import { FlatList, TouchableOpacity, View } from 'react-native';
import { CrossIcon } from '@assets/images';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import { useEffect } from 'react';
import Gleap from 'react-native-gleapsdk';
import MenuList from '../MyAccount/MenuList';
import { styles } from './styles';
import HelpAndSupport from '@assets/images/helpAndSupport';
import GleapInitialization from './hooks/useGleapInitialization';
import Config from 'react-native-config';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const Help = () => {
  GleapInitialization();
  const menuList = [
    { image: <HelpAndSupport />, label: 'Labels.myAccount.askAQuestion' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.reportABug' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.featureRequest' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.releaseNotes' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.faq' },
  ];
  const handleItemClick = async (label: string) => {
    switch (label) {
      case 'Labels.myAccount.faq':
        Gleap.openHelpCenter(false);
        break;
      case 'Labels.myAccount.releaseNotes':
        Gleap.openNews(false);
        break;
      case 'Labels.myAccount.featureRequest':
        Gleap.startClassicForm('featurerequests', false);
        break;

      case 'Labels.myAccount.reportABug':
        Gleap.startClassicForm('bugreporting', false);
        break;
      case 'Labels.myAccount.askAQuestion':
        Gleap.startClassicForm(Config.GLEAP_ASK_QUESTION_KEY + '', false);
        break;

      default:
        break;
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <TouchableOpacity style={styles.crossIconStyle} onPress={goBack}>
          <CrossIcon />
        </TouchableOpacity>
        <Text
          content={'Labels.myAccount.helpSupport'}
          style={[globalStyles.primaryText, styles.marginBottom56]}
        />
        <FlatList
          style={globalStyles.marginBottom16}
          data={menuList}
          renderItem={({ item }) => MenuList(item, handleItemClick)}
          keyExtractor={item => item.label}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default Help;
