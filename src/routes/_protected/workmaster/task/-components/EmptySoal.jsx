import { Button } from "@heroui/button"
import { FolderClosed, Import, Plus, UploadCloud } from "lucide-react"
import CreateSoalModal from "./soal/CreateSoalModal"
import UploadModalComponent from "../../../../../components/modal/UploadModalComponent"
import { Form, Input, ModalFooter, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tooltip, useDisclosure } from "@heroui/react"
import { soalService } from "../../../../../service/masterbook/soal.service"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

const EmptySoal = ({taskId}) => {
    const state = useDisclosure()
    const [upLoaded, setUploaded] = useState([])
    const [code, setCode] = useState(null)
    
    const hasError = upLoaded.length === 0 || upLoaded.some(i => !!i.error)

    const handleUpload = async (e) => {
        setUploaded([])
        setCode(null)
        const res = await soalService.import({file: e})
        setCode(res.data.temp_code)
        const resData = res.data.data.map((i, index) => {
            return {...i, error: res.data.errors.find(er => er.row === index)}
        })
        setUploaded(resData)
    }

    const qc = useQueryClient()

    const mutation = useMutation({
        mutationFn: async (payload) => {
            await soalService.submit_import(payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', taskId]})
            state.onClose()
        }
    })

    return (
        <div className="flex items-center justify-center">
            <div className="w-100 text-center space-y-4">
                <div className="flex justify-center">
                    <Button isDisabled variant='light' isIconOnly className='bg-foreground-100'>
                        <FolderClosed size={20} />
                    </Button>
                </div>
                <div className="font-semibold">Belum Ada Soal</div>
                <div className="text-foreground-500">Kamu belum memiliki soal. Mulailah dengan membuat soal pertama mu.</div>
                <div className="flex items-center justify-center gap-2">
                    <CreateSoalModal textTrigger="Create New" taskId={taskId} />
                    
                    <UploadModalComponent
                        size="4xl"
                        buttonTrigger={
                            <Button onPress={state.onOpen} startContent={<Import size={16} />} variant='shadow'>
                                Import Soal
                            </Button>
                        }
                        state={state}
                        hideFooter={hasError}
                        formId={'form-import'}
                    >
                        <Input 
                            color="primary"
                            name="file" 
                            type="file" 
                            startContent={<UploadCloud size={24} />}
                            description="Accept formats .xlsx .xls"
                            accept="xlsx"
                            onChange={(e) => handleUpload(e.target.files[0])}  
                            isClearable   
                        />

                        {
                            upLoaded.length > 0 && (
                                <div className="flex flex-col gap-2">
                                    <Table>
                                        <TableHeader>
                                            <TableColumn>No</TableColumn>
                                            <TableColumn>Soal</TableColumn>
                                        </TableHeader>
                                        <TableBody>
                                            {
                                                upLoaded?.map((i, index) => {
                                                    return (
                                                        <TableRow key={index}>
                                                            <TableCell>{index+1}</TableCell>
                                                            <TableCell>
                                                                <div className="">
                                                                    <Tooltip hidden={!i.error} content={JSON.stringify(i.error?.error)}>
                                                                        <div className={!!i.error && 'text-red-500'}>{i.pertanyaan}</div>
                                                                    </Tooltip>
                                                                </div>
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                                })
                                            }
                                        </TableBody>
                                    </Table>
                                </div>
                            )
                        }

                        <Form id='form-import' onSubmit={(e) => {
                            e.preventDefault()
                            mutation.mutate({
                                    mastertask: taskId,
                                    pertanyaan: code,
                                }
                            )
                        }}></Form>

                    </UploadModalComponent>

                </div>
            </div>
        </div>
    )
}

export default EmptySoal