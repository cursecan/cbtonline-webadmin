import { Button } from '@headlessui/react'

const ButtonComponent = ({
    children,
    loading=false,
    onClick=()=>{},
    ...props
}) => {
    return (
        <Button
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all ease-linear" 
            onClick={onClick}
            {...props}
        >
            { children }
        </Button>
    )
}

export default ButtonComponent
