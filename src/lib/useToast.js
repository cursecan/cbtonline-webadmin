import { addToast } from "@heroui/react"

export const useToast = () => {
    const success = (message) => {
        addToast({
            title: 'Success',
            description: message,
            color: 'success'
        })
    }
    const error = (message) => {
        addToast({
            title: 'Failed',
            description: message,
            color: 'danger'
        })
    }

    return {success, error}
}