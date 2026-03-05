import { Button, Form, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react"

const UploadModalComponent = ({
    buttonTrigger,
    state,
    children,
    formId,
    size="sm",
    hideFooter=false
}) => {
    return (
        <>
            { buttonTrigger }
            <Modal size={size} isOpen={state?.isOpen} onOpenChange={state?.onOpenChange}>
                <ModalContent>
                    {
                        (onClose) => (
                            <>
                                <ModalHeader>
                                    Upload
                                </ModalHeader>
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
                            </>
                        )
                    }
                </ModalContent>
            </Modal>
        </>
    )
}

export default UploadModalComponent