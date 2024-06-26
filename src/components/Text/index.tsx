import React from 'react';
import { Text as RNText } from 'react-native';
import { Color, FontSizes, FontWeight } from '../../constants/common';

interface TextProps {
    content: string;
    fontSize?: number;
    fontWeight?: string;
    links?: LinkText[];
    style?: object;
    color?: string,
}

interface LinkText {
    text?: string;
    onPress: () => void;
    style?: object;
}

const Text = ({
  content,
  fontSize = FontSizes.fontMedium1,
  fontWeight = FontWeight.normal,
  color = Color.white,
  links = [],
  style,
}: TextProps) => {
  const renderText = () => {
    if (links.length === 0) {
      // No links, render normal text
      return <RNText style={[{ fontSize, fontWeight, color }, style]}>{content}</RNText>;
    }

    const contentElements = [];
    let contentToProcess = content;

    links.forEach((link, index) => {
      if (link.text) {
        const linkIndex = contentToProcess.indexOf(link.text);
        if (linkIndex !== -1) {
          if (linkIndex > 0) {
            contentElements.push(
              <RNText key={`text-before-${index}`} style={[{ fontSize, fontWeight, color }, style]}>
                {contentToProcess.substring(0, linkIndex)}
              </RNText>
            );
          }
          contentElements.push(
            <RNText
              key={`link-${index}`}
              style={link.style}
              onPress={link.onPress}
            >
              {link.text}
            </RNText>
          );
          contentToProcess = contentToProcess.substring(linkIndex + link.text.length);
        }
      }
    });

    if (contentToProcess.length > 0) {
      contentElements.push(
        <RNText key="text-after-last-link" style={[{ fontSize, fontWeight, color }, style]}>
          {contentToProcess}
        </RNText>
      );
    }

    return contentElements;
  };

  return (
    <RNText>
      {renderText()}
    </RNText>
  );
};

export default Text;
