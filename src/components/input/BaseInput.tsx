import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import Input from "@mui/material/Input"
import { InputProps } from "@mui/material/Input"
import FormHelperText from "@mui/material/FormHelperText"

type InputErrorType = {
  isErrorState: boolean
  message?: string
}

type BaseInputProps = {
  label: string
  required?: boolean
  placeholder: string
  error?: InputErrorType
  inputProps?: InputProps
  classes?: string
}

const BaseInputField = (props: BaseInputProps) => {
  return (
    <FormControl
      required={props?.required ?? true}
      variant="outlined"
      classes={props.classes}
    >
      <InputLabel>{props.label}</InputLabel>
      <Input {...props.inputProps} placeholder={props.placeholder} />
      {props?.error?.isErrorState && (
        <FormHelperText color="error">{props?.error?.message}</FormHelperText>
      )}
    </FormControl>
  )
}

export default BaseInputField
