import React, { useState } from 'react';
import { View, Modal, TouchableWithoutFeedback, TextInput } from 'react-native';
import Text from '@components/Text';
import { ButtonRole, Color, Percentages, Spacing } from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import styles from './styles';
import Button from '@components/Button';
import TextWrapper from '@components/TextWrapper';

const EditGroupNameModal = ({ visible, onClose, saveName }: any) => {

    const [groupName, setGroupName] = useState(false);

    const closeModal = () => {
        onClose()
    };

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={closeModal}
        >
            <TouchableWithoutFeedback onPress={closeModal}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.bottomSheet}>
                            <View>
                                <Text
                                    content={Labels.chatFeed.ChangeGroupName}
                                    style={styles.channelHeader}
                                />
                                <View style={styles.spaceBetweenView}>

                                    <TextInput
                                        placeholder={Labels.chatFeed.EnterName}
                                        placeholderTextColor={Color.white}
                                        style={styles.inputStyle}
                                        onChangeText={(val) => setGroupName(val)}
                                    />
                                </View>

                                <View style={styles.btnLogin}>
                                    <Button
                                        onPress={closeModal}
                                        width={Percentages.percent45}
                                        title={Buttons.CANCEL}
                                        role={ButtonRole.transparentContainerYellow}
                                        color={Color.white} />
                                    <TextWrapper style={styles.spacing16} />
                                    <Button
                                        onPress={() => saveName(groupName)}
                                        width={Percentages.percent45}
                                        color={Color.chineseBlack}
                                        title={Buttons.SAVE}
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
export default EditGroupNameModal;
