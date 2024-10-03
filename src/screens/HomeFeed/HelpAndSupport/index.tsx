import Header from '@components/Header';
import { View, FlatList, SafeAreaView } from 'react-native';
import { Phone, WebSite } from '@assets/images';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Links } from '@constants/links';
import { PhoneNo } from '@constants/common';
import RenderHelpAndSupportSettings from './RenderHelpAndSupportSettings';
import { Labels, Placeholders } from '@constants/labels';
import { styles } from './styles';
import SupportInput from './InputSupport';
import { useState } from 'react';
import { HelpAndSupportProps } from '@types/common';
import { goBack } from '@utils/navUtils';

export const HelpAndSupportList = [
  { icon: <WebSite />, itemName: Links.Pickleball_Go_Url },
  { icon: <Phone />, itemName: PhoneNo },
];

const HelpAndSupport = () => {
  const [supportVal, setSupportVal] = useState('');
  const [supportError, setSupportError] = useState('');

  const handleOnChange = (val: string) => {
    setSupportError('');
    setSupportVal(val);
  };
  return (
    <SafeAreaView style={globalStyles.safeAreaView}>
      <Header title={Labels.myAccount.helpSupport} goBack={goBack} />
      <View style={styles.mainContainer}>
        <Text
          content={Labels.myAccount.contactUs}
          style={[globalStyles.primaryText, styles.marginBottom24]}
        />
        <FlatList
          style={styles.listView}
          data={HelpAndSupportList}
          renderItem={({ item }) => RenderHelpAndSupportSettings({ item })}
        />

        <Text
          content={Labels.myAccount.support}
          style={[
            globalStyles.primaryText,
            globalStyles.marginTop24,
            styles.marginBottom24,
          ]}
        />
        <SupportInput
          value={supportVal}
          onChangeText={value => handleOnChange(value)}
          placeholder={Placeholders.SUPPORT}
          label={Labels.myAccount.howWeCanHelp}
          hasLink={true}
          error={supportError}
        />
        <Text
          style={globalStyles.secondaryText}
          content={Labels.myAccount.supportHandle}
        />
      </View>
    </SafeAreaView>
  );
};

export default HelpAndSupport;
