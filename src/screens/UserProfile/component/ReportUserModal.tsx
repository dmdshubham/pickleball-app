import React, { useState } from 'react';
import {
  Modal,
  View,
  TouchableWithoutFeedback,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { ReportUserReason } from '../../../data/DummyDataList';
import { ButtonRole, Color, Percentages } from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { ReportUserModalProps } from './types';

const ReportUserModal = ({
  isSheetVisible,
  setSheetVisible,
  reportUser,
}: ReportUserModalProps) => {
  const { t } = useTranslation();
  const [reportReason, setReportReason] = useState('');

  const renderReasonItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() => setReportReason(item?.label)}
      style={
        reportReason == item?.label
          ? styles.selectedReasonContainer
          : styles.reasonContainer
      }>
      <Text content={item?.label} style={styles.resonText} />
    </TouchableOpacity>
  );

  return (
    <Modal
      transparent
      visible={isSheetVisible}
      animationType="fade"
      onRequestClose={() => setSheetVisible(false)}>
      <TouchableWithoutFeedback onPress={() => setSheetVisible(false)}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View>
                <Text
                  content={t('Labels.contacts.reportHeaderText')}
                  style={styles.alertText}
                />
                <Text
                  content={t('Labels.contacts.reportMainText')}
                  style={styles.reportDescriptionText}
                />

                <FlatList
                  data={ReportUserReason}
                  renderItem={renderReasonItem}
                  keyExtractor={(item, index) => index.toString()}
                  scrollEnabled={false}
                  contentContainerStyle={{ marginVertical: 16 }}
                />

                <Text
                  content={t('Labels.contacts.reportSemiText')}
                  style={styles.reportDescriptionText}
                />

                <View style={styles.btnLogin}>
                  <Button
                    onPress={() => setSheetVisible(false)}
                    width={Percentages.percent45}
                    title={'Buttons.CANCEL'}
                    role={ButtonRole.transparentContainerYellow}
                    color={Color.white}
                  />
                  <TextWrapper style={styles.spacing16} />
                  <Button
                    onPress={reportUser}
                    width={Percentages.percent45}
                    color={Color.chineseBlack}
                    title={'Buttons.SUBMIT'}
                    role={ButtonRole.primary}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ReportUserModal;
