import { Avatar, Badge, Button, Card, CardBody, Checkbox, Listbox, ListboxItem, Tooltip } from "@heroui/react"
import ButtonComponent from "../../../../../components/form/ButtonComponent"
import { Check, Pencil, PencilLine, PencilRuler, Plus } from "lucide-react";
import CreateOpsiModal from "./opsi/CreateOpsiModal";
import EditOpsiModal from "./opsi/EditOpsiModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { soalService } from "../../../../../service/masterbook/soal.service";
import { useToast } from "../../../../../lib/useToast";


const OptionCode = ({index}) => {
    return (
        <Avatar fallback={String.fromCharCode(65+index)} className={'bg-secondary-50'}  size="sm" />
    )
}

const OpsiList = ({
        soal
    }) => {

    const opsis = soal.option_soal
    const qc = useQueryClient()
    const toast = useToast()

    const mutation = useMutation({
        mutationFn: async ({id, payload}) => {
            await soalService.update(id, payload)
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['task-soals', soal.mastertask]})
        },
        onError: (e) => {
            toast.error(e.message)
        }
    })

    const handleChangeAnswer = (e) => {
        mutation.mutate({
            id: soal.id,
            payload: {
                ...soal,
                key_answer: e.target.value
            }
        })
    }

  return (
    <div className="space-y-4">
        <div className="justify-between flex">
            <div className="text-foreground-400 italic">
                { opsis.length === 0 ? 'Belum ada opsi jawaban!' : 'Pilihan jawaban'}
            </div>
            {
                opsis.length < 5 && (
                    <CreateOpsiModal soal={soal} />
                )
            }
        </div>
        <div className="space-y-2">
            {
                opsis.map((opsi, index) => {
                    return (
                        <Card key={index}>
                            <CardBody>
                                <div className="flex items-center gap-4 flex-1">
                                    <OptionCode index={index} />
                                    <div className="flex-1">
                                        { opsi.text }
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Tooltip content="Pilih jawaban">
                                            <Checkbox value={opsi.id} isSelected={opsi.id===soal.key_answer} onChange={handleChangeAnswer} />
                                        </Tooltip>
                                        <EditOpsiModal ops={opsi} soalId={soal.id} />
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    )
                })
            }
        </div>
    </div>
  )
}

export default OpsiList