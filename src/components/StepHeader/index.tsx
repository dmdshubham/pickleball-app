import Text from "@components/Text";
import TextWrapper from "@components/TextWrapper";
import globalStyles from "@styles/globalStyles";

interface StepHeaderPorps {
    heading?: string,
    subHeading?: string,
    styles? : Object
}

const StepHeader = ({ heading, subHeading, styles }: StepHeaderPorps) => {
  return (
    <>
      {heading ? <TextWrapper>
        <Text
          style={[globalStyles.primaryText, styles]}
          content={heading} />
      </TextWrapper> : null}

      {subHeading ? <Text
        style={globalStyles.subHeading}
        content={subHeading} /> :
        null}
    </>
  );
};

export default StepHeader;
