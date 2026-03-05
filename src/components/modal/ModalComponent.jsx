import { Button } from "@heroui/react"
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react"

const ModalComponent = ({
    triggerButton,
    header,
    children,
    formId,
    state,
    hideFooter=false,
    isOpen=true,
    ...props
    // onOpenChange=()=>{}
}) => {
    return (
        <>
            { triggerButton && triggerButton }
            <Modal isOpen={isOpen && state?.isOpen} onOpenChange={state?.onOpenChange} {...props} >
                <ModalContent>
                    {
                        (onClose) => (<>
                            <ModalHeader>{header || 'Modal Header'}</ModalHeader>
                            <ModalBody>
                                { children }
                            </ModalBody>
                            {
                                !hideFooter && (
                                    <ModalFooter>
                                        <Button color="danger" variant="light" onPress={onClose}>
                                            Close
                                        </Button>
                                        <Button type="submit" form={formId} color="primary">Submit</Button>
                                    </ModalFooter>
                                    
                                )
                            }
                        </>)
                    }
                </ModalContent>
            </Modal>
        </>
    )
}

export default ModalComponent