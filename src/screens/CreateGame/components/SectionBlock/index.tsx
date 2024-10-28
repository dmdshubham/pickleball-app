import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color } from '@constants/common';
import { styles } from './styles';
import { ItemProps } from './types';

const SectionBlock = ({ slugIndex, title, content, dataSource, setDataSource }: ItemProps) => {

    const handleItemPress = (itemIndex: number) => {
        const newItems = [...dataSource];
        newItems[slugIndex].content.forEach((item: any, index: number) => {
            newItems[slugIndex].content[index].isSelected = false;
        });
        newItems[slugIndex].content[itemIndex].isSelected = !newItems[slugIndex].content[itemIndex].isSelected;
        setDataSource(newItems);
    };

    return (
        <View key={slugIndex}>
            {title && (
                <View style={styles.sectionBlockTitle}>
                    <Text content={title} style={styles.sectionBlockTitleText} />
                </View>
            )}
            <View style={styles.sectionBlockContent}>
                {content && content?.map((item: any, itemIndex: number) => (
                    <TouchableOpacity
                        key={itemIndex}
                        onPress={() => handleItemPress(itemIndex)}
                        style={[
                            {
                                backgroundColor: item.isSelected ? Color.iris : Color.transparent,
                                borderColor: item.isSelected ? Color.iris : Color.white,
                            },
                            styles.optionWrapper,
                        ]}
                    >
                        <Text content={item.title} style={styles.optionText} />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};
export default SectionBlock;
