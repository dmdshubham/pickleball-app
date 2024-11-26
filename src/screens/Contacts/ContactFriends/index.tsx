import React, { useState } from 'react';
import { TouchableOpacity, View, SafeAreaView, FlatList } from 'react-native';
import { ButtonRole, Color } from '@constants/common';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import Button from '@components/Button';
import { styles } from './styles';
import CloseGray from '@assets/images/closeGray';
import ContactCard from '@components/ContactCard';
import { ContactTypes } from './types';
import { popToTop, push } from '@utils/navUtils';
import { SEARCH_FOLLOWERS } from '@constants/screens';
import { useTranslation } from 'react-i18next';
import { useRoute } from '@react-navigation/native';

const ContactFriends = ({}) => {
  const { t } = useTranslation();
  const route = useRoute();
  const { data } = route.params;

  const renderItem = ({ item }: { item: ContactTypes }) => (
    <ContactCard item={item} onFollow={() => onFollow(item?.uuid)} />
  );

  const onFollow = (id: string) => {};

  const onContinue = () => {
    push(SEARCH_FOLLOWERS);
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.container]}>
      <View style={styles.semiContainer}>
        <TouchableOpacity onPress={() => popToTop()} style={styles.skipButton}>
          <CloseGray />
        </TouchableOpacity>

        <Text
          content={t('Labels.contacts.playPickleball')}
          style={styles.titleText}
        />
        <Text
          content={
            t('Labels.contacts.excellent') +
            data.length +
            t('Labels.contacts.alreadyMemberPickleball')
          }
          style={styles.semiTitleText}
        />

        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.name}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contactsGrid}
          columnWrapperStyle={styles.columnWrapper}
        />

        <Button
          onPress={() => onContinue()}
          color={Color.chineseBlack}
          title={'Buttons.CONTINUE'}
          role={ButtonRole.primary}
          style={styles.buttonContainer}
        />
      </View>
    </SafeAreaView>
  );
};

export default ContactFriends;
