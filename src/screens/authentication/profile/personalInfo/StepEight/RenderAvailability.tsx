import Button from "@components/Button"
import { ButtonRole, Color, Percentages } from "@constants/common"

const RenderAvailability = () => {

 const Days = [
    {day: 'Monday'},
    {day: 'Tuesday'},
    {day: 'Wednesday'},
    {day: 'Thursday'},
    {day: 'Friday'},
    {day: 'Saturday'},
    {day: 'Sunday'}
  ]
  Days.map(day => {
    return (
        <Button
        width={Percentages.hundred}
        title={day}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        // onPress={onBackPress}
      />
    )
  })
       
    }
   

export default RenderAvailability;