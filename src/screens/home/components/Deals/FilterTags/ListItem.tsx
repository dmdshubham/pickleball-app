import React, { } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { White_x } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from "@constants/common";

const ListItem = ({ itemm , setListData, indexx, data}) => (
    <TouchableOpacity onPress={() => {
       let arr = data.map((item, index)=>{
            // if(index == indexx){
            //     itemm.isSelected = !itemm.isSelected 
            // }
            // return {...item}
            if (index == indexx) return { title: item.title, isSelected: !item.isSelected };
            else return item;
        })
        console.log("==", arr);
        setListData(arr)
        
    }} style={[styles.tagView,{backgroundColor: itemm.isSelected ? "#572BD6" : 'black', borderWidth: itemm.isSelected ? 0 : 1}]}>
        <Text
            content={itemm.title}
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontMedium1}
        />
        {itemm.isSelected &&
            <White_x />
        }
    </TouchableOpacity>
);

export default ListItem;
