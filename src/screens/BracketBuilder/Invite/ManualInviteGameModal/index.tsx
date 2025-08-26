import React, { useEffect } from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Height,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { ManualInviteGameModalProps } from '../types';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import ModalView from '@components/ModalView';
import TouchableOpacity from '@components/Touchable';
import Clipboard from '@react-native-clipboard/clipboard';
import { ShowGlobalToast } from '@utils/toastProvider';
import { CopyIcon } from '@assets/images';

const ManualInviteGameModal = ({
  isSheetVisible,
  shareUrl,
  onCloseSheet,
}: ManualInviteGameModalProps) => {
  const { t } = useTranslation();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const userName = `${userData?.first_name} ${userData?.last_name}`;
  const inviteGameText = `${t('ShareTexts.gameInviteShare', { userName: userName })}`;

  const copyLink = () => {
    const copyString = `${inviteGameText}\n${shareUrl}`;
    Clipboard.setString(copyString);
    onCloseSheet();
    setTimeout(() => {
      ShowGlobalToast('Alert.copiedToClipboard', ToastEnumType.success);
    }, Timeout.timeout150);
  };

  return (
    <ModalView
      transparent={true}
      animationType="slide"
      visible={isSheetVisible}
      showBlurBackground
      blurValue={Height.height20}>
      <TouchableWithoutFeedback onPress={onCloseSheet}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.bottomSheet}>
              <Text
                content={t('Labels.exploreScreen.inviteManually')}
                style={styles.alertText}
              />
              <Text
                content={inviteGameText}
                style={styles.reportDescriptionText}
              />
              <View style={styles.linkView}>
                <Text content={shareUrl} style={styles.link} />
                <TouchableOpacity onPress={copyLink} style={styles.copyTxtView}>
                  <CopyIcon color={Color.black} />
                </TouchableOpacity>
              </View>

              <View style={styles.btnLogin}>
                <Button
                  onPress={onCloseSheet}
                  width={Percentages.percent48}
                  title={'Buttons.CLOSE'}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                />
                <TextWrapper style={styles.spacing16} />
                <Button
                  onPress={copyLink}
                  width={Percentages.percent48}
                  color={Color.chineseBlack}
                  title={'Buttons.COPY_INVITE'}
                  role={ButtonRole.primary}
                />
              </View>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ModalView>
  );
};

export default ManualInviteGameModal;
