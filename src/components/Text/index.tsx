import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

interface TextProps extends RNTextProps {
  content: string;
  fontSize?: number;
  links?: LinkText[];
  style?: RNTextProps['style'];
  color?: string;
  fontFamily?: string;
  additionalText?: string;
  lineHeight?: number;
  fontWeight?: string;
  fontStyle?: 'normal' | 'italic';
}

interface LinkText {
  text?: string;
  onPress: () => void;
  style?: RNTextProps['style'];
}

const Text = ({
  content,
  additionalText = '',
  fontSize,
  fontFamily,
  links = [],
  style,
  lineHeight,
  fontWeight,
  fontStyle,
  ...props
}: TextProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { color = theme.colors.text } = props;
  const renderText = () => {
    if (links?.length === 0) {
      // No links, render normal text
      return (
        <RNText
          allowFontScaling={false}
          style={[
            { fontSize, color, fontFamily, lineHeight, fontWeight, fontStyle },
            style,
          ]}
          ellipsizeMode="tail"
          {...props}>
          {`${t(content)}${additionalText ? ' ' + additionalText : ''}`}
        </RNText>
      );
    }

    const contentElements = [];
    let contentToProcess = content;

    links.forEach((link, index) => {
      if (link.text) {
        const linkIndex = contentToProcess?.lastIndexOf(link.text);
        if (linkIndex !== -1) {
          if (linkIndex > 0) {
            contentElements.push(
              <RNText
                allowFontScaling={false}
                key={`text-before-${index}`}
                style={[
                  { fontSize, color, fontFamily, lineHeight, fontStyle },
                  style,
                ]}>
                {contentToProcess?.substring(0, linkIndex)}
              </RNText>,
            );
          }
          contentElements.push(
            <RNText
              allowFontScaling={false}
              key={`link-${index}`}
              style={[{ fontSize, fontFamily, lineHeight }, link.style]}
              onPress={link.onPress}>
              {t(link.text)}
            </RNText>,
          );
          contentToProcess = contentToProcess?.substring(
            linkIndex + link.text?.length,
          );
        }
      }
    });

    if (contentToProcess?.length > 0) {
      contentElements.push(
        <RNText
          allowFontScaling={false}
          key="text-after-last-link"
          style={[
            { fontSize, color, fontFamily, lineHeight, fontStyle },
            style,
          ]}>
          {t(contentToProcess)}
        </RNText>,
      );
    }

    return contentElements;
  };

  return (
    <RNText allowFontScaling={false} style={style} {...props}>
      {renderText()}
    </RNText>
  );
};

export default Text;
