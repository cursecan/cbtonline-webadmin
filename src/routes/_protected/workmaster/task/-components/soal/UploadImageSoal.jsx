import { useRef, useState } from "react";
import {
    ImageKitAbortError,
    ImageKitInvalidRequestError,
    ImageKitServerError,
    ImageKitUploadNetworkError,
    upload,
} from "@imagekit/react";
import { utilService } from "../../../../../../service/masterbook/utils.service";
import { Input, Progress, useDisclosure } from "@heroui/react";
import ModalComponent from "../../../../../../components/modal/ModalComponent";
import IconButton from "../../../../../../components/form/IconButton";
import { Image } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { soalService } from "../../../../../../service/masterbook/soal.service";

const UploadImageSoal = ({soal}) => {
    const [progress, setProgress] = useState(0);
    const state = useDisclosure()

    // Create a ref for the file input element to access its files easily
    const fileInputRef = useRef(null);
    const qc = useQueryClient()

    const mutation = useMutation({
        mutationFn: async ({id, payload}) => {
            return await soalService.update(id, payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', soal.mastertask]})
            state.onClose()
            setProgress(0)
        }
    })




    // Create an AbortController instance to provide an option to cancel the upload if needed.
    const abortController = new AbortController();



    const authenticator = async () => {
        try {
            // Perform the request to the upload authentication endpoint.
            const response = await utilService.getTokenKit()
        
            const { signature, expire, token, publicKey } = response.data;
            return { signature, expire, token, publicKey };
        } catch (error) {
            // Log the original error for debugging before rethrowing a new error.
            console.error("Authentication error:", error);
            throw new Error("Authentication request failed");
        }
    };

    const handleUpload = async () => {
        // Access the file input element using the ref
        const fileInput = fileInputRef.current;
        if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
            alert("Please select a file to upload");
            return;
        }

        // Extract the first file from the file input
        const file = fileInput.files[0];

        // Retrieve authentication parameters for the upload.
        let authParams;
        try {
            authParams = await authenticator();
        } catch (authError) {
            console.error("Failed to authenticate for upload:", authError);
            return;
        }
        const { signature, expire, token, publicKey } = authParams;

        // Call the ImageKit SDK upload function with the required parameters and callbacks.
        try {
            const uploadResponse = await upload({
                // Authentication parameters
                expire,
                token,
                signature,
                publicKey,
                file,
                fileName: file.name, // Optionally set a custom file name
                // Progress callback to update upload progress state
                onProgress: (event) => {
                    setProgress((event.loaded / event.total) * 100);
                },
                // Abort signal to allow cancellation of the upload if needed.
                abortSignal: abortController.signal,
            });

            mutation.mutate({
                id: soal.id,
                payload: {...soal, image: uploadResponse.url, thumbnail: uploadResponse.thumbnailUrl}
            })
        } catch (error) {
            // Handle specific error types provided by the ImageKit SDK.
            if (error instanceof ImageKitAbortError) {
                console.error("Upload aborted:", error.reason);
            } else if (error instanceof ImageKitInvalidRequestError) {
                console.error("Invalid request:", error.message);
            } else if (error instanceof ImageKitUploadNetworkError) {
                console.error("Network error:", error.message);
            } else if (error instanceof ImageKitServerError) {
                console.error("Server error:", error.message);
            } else {
                // Handle any other errors that may occur.
                console.error("Upload error:", error);
            }
        }
    };


    return (

        <ModalComponent hideFooter state={state} header={'Upload Image'} triggerButton={<IconButton onPress={state.onOpen} variant="light" icon={<Image size={16} />} />}>  
            <div className="mb-5">
                <Input label="Upload (optional)" accept="image/*" type="file" ref={fileInputRef} onChange={handleUpload} />
                <Progress className="mt-4" aria-label="Loading..." value={progress} />
            </div>
        </ModalComponent>
    )
}

export default UploadImageSoal