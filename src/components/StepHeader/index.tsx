import Text from '@components/Text';
import TextWrapper from '@components/TextWrapper';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface StepHeaderPorps {
  heading?: string;
  subHeading?: string;
  styles?: Object;
  additionalText?: string;
}

const StepHeader = ({
  heading,
  subHeading,
  styles,
  additionalText,
}: StepHeaderPorps) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <>
      {heading ? (
        <Text
          style={[globalStyles.primaryText, styles]}
          additionalText={additionalText}
          content={heading}
        />
      ) : null}

      {subHeading ? (
        <Text style={globalStyles.subHeading} content={subHeading} />
      ) : null}
    </>
  );
};

export default StepHeader;
