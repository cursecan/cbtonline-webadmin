import { Button, Tooltip } from "@heroui/react"

const IconButton = ({
    icon,
    tooltip,
    onPress=()=>{},
    ...props
}) => {
    return (
        <Tooltip content={tooltip} hidden={!tooltip}>
            <Button
                onPress={onPress}
                isIconOnly
                {...props}
            >
                { icon && icon}
            </Button>
        </Tooltip>
    )
}

export default IconButton