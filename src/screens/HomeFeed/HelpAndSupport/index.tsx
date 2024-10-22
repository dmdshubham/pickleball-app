import Header from '@components/Header';
import { View, FlatList } from 'react-native';
import { Phone, WebSite } from '@assets/images';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { Links } from '@constants/links';
import { ButtonRole, Color, PhoneNo } from '@constants/common';
import RenderHelpAndSupportSettings from './RenderHelpAndSupportSettings';
import { Buttons, Labels, Placeholders } from '@constants/labels';
import { styles } from './styles';
import SupportInput from './InputSupport';
import { useState } from 'react';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Button from '@components/Button';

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
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.helpSupport'} goBack={goBack} />
      <View style={styles.mainContainer}>
        <Text
          content={'Labels.myAccount.contactUs'}
          style={[globalStyles.primaryText, styles.marginBottom24]}
        />
        <FlatList
          style={styles.listView}
          data={HelpAndSupportList}
          renderItem={({ item }) => RenderHelpAndSupportSettings({ item })}
          scrollEnabled={false}
          keyExtractor={({ item }) => item + ''}
        />

        <Text
          content={'Labels.myAccount.support'}
          style={[
            globalStyles.primaryText,
            globalStyles.marginTop24,
            styles.marginBottom24,
          ]}
        />
        <SupportInput
          value={supportVal}
          onChangeText={value => handleOnChange(value)}
          placeholder={'Placeholders.SUPPORT'}
          label={'Labels.myAccount.howWeCanHelp'}
          hasLink={true}
          error={supportError}
        />
        <Text
          style={globalStyles.secondaryText}
          content={'Labels.myAccount.supportHandle'}
        />
      </View>
      <View style={styles.saveStyle}>
        <Button
          title={'Buttons.SUBMIT'}
          role={ButtonRole.primary}
          color={Color.white}
          onPress={goBack}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default HelpAndSupport;
