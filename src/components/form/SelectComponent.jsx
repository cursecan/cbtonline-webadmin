import { Select, SelectItem } from "@heroui/react"
import { useState } from "react"

const SelectComponent = ({
    label,
    dataOptions=[],
    labelPlacement="outside",
    onChange=()=>{},
    ...props
}) => {

    const [value, setValue] = useState(props.value || '')

    const handleSelectedChange = (e) => {
        setValue(e.target.value)
        onChange(e)
    }

    return (
        <Select 
            label={label} 
            selectedKeys={[value]}
            onChange={handleSelectedChange}
            labelPlacement={labelPlacement} 
            {...props} 
        >
            {
                dataOptions.map(i => {
                    return (
                        <SelectItem key={i.id}>{i.label || i.name}</SelectItem>
                    )
                })
            }
        </Select>
    )
}

export default SelectComponent