import { Fonts, FontSizes, Spacing } from "@constants/common";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    winnerText: {
        fontSize: FontSizes.fontMedium3, 
        fontFamily: Fonts.workSansMedium 
    },
    nameText: { 
        fontSize: FontSizes.fontMedium1, 
        fontFamily: Fonts.workSansMedium 
    },
    
    imgTextContent: { 
        flexDirection: 'column', 
        alignItems: 'center' 
    },
})