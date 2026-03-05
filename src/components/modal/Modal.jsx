import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"

const Modal = ({
    children,
    isOpen, 
    onClose=()=>{}
}) => {


    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
        >
            <div className="fixed inset-0 w-full h-screen z-10 flex items-center justify-center bg-black/50">
                <div className="bg-white p-4 rounded-md shadow-md max-w-xl w-full">
                    <DialogPanel>
                        <DialogTitle>
                            <h2 className="text-2xl font-bold">Task Detailx</h2>
                        </DialogTitle>
                        {children}
                    </DialogPanel>
                </div>
            </div>

        </Dialog>
    )
}

export default Modal