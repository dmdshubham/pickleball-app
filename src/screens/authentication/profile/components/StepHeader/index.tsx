import Text from "../../../../../components/Text"
import TextWrapper from "../../../../../components/TextWrapper"
import { Onboarding } from "../../../../../constants/labels"
import globalStyles from "../../../../../styles/globalStyles"

interface StepHeaderPorps {
    heading?: string,
    subHeading?: string
}

const StepHeader = ({ heading, subHeading }: StepHeaderPorps) => {
    return (
        <>
            {heading ? <TextWrapper>
                <Text
                    style={globalStyles.primaryText}
                    content={heading} />
            </TextWrapper> : null}

            {subHeading ? <Text
                style={globalStyles.subHeading}
                content={subHeading} /> :
                null}
        </>
    )
}

export default StepHeader