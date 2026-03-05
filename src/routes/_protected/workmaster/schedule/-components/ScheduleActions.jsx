import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownSection, DropdownTrigger, useDisclosure } from "@heroui/react"
import IconButton from "../../../../../components/form/IconButton"
import { EllipsisVertical } from "lucide-react"
import CancelSchedule from "./actions/CancelSchedule"
import CloseSchedule from "./actions/CloseSchedule"
import jsPDF from "jspdf"
import {autoTable} from "jspdf-autotable"
import QRCode from "qrcode"
import dayjs from "dayjs"
import CopyTaskModal from "../../task/-components/actions/CopyTaskModal"

const ScheduleActions = ({schedule, soal}) => {
    // state
    const cancelState = useDisclosure()
    const closeState = useDisclosure()
    const copyState = useDisclosure()
    
    const printQr = async () => {
        const doc = new jsPDF()
        const qr = await QRCode.toDataURL(schedule.id)

        autoTable(doc, {
            startY: 100,
            theme: 'plain',
            bodyStyles: {halign: 'center', fontSize: 16, fontStyle: 'bold'},
            body: [
                [schedule.mastertask.mapel],
                [`KELAS ${schedule.mastertask.kelas.display_kelas}`],
                ['']
            ],
            didDrawCell: (data) => {
                if (data.row.index === 2) {
                    const imgW = 100
                    const imgH = 100

                    const x = data.cell.x + (data.cell.width - imgW) / 2

                    doc.addImage(
                        qr,
                        'PNG',
                        x, data.cell.y + 1, imgW, imgH
                    )
                }
            },
        })

        doc.save('qr.pdf')
    }


    const printSoal = () => {
        const doc = new jsPDF()


        const dataSoal = soal.results.map((i, index) => {
            const perSoal = []
            perSoal.push({content: `${index+1}.`})
            perSoal.push({content: i.pertanyaan})

            const options = i.option_soal.map((op, opIndex) => {
                return [{content: ''},{content: `${String.fromCharCode(97+opIndex)}. ${op.text}`, styles: {cellPadding: {left: 10}}}]
            })

            return [perSoal, ...options]
        })  
        
        
        autoTable(doc, {
            tableWidth: 'wrap',
            styles: {cellWidth: 'wrap'},
            theme: 'plain',
            body: [
                [{content: 'Mata Pelajaran'}, `: ${schedule.mastertask.mapel}`],
                ['Kelas', `: ${schedule.mastertask.kelas.display_kelas}`],
                ['Tanggal', `: ${dayjs(schedule.start_date).format('DD MMMM YYYY')}`],
                ['Waktu', `: ${dayjs(schedule.start_date).format('HH.mm - HH.mm')}`]
            ]
        })
        
        autoTable(doc, {
            theme: 'plain',
            body: dataSoal.flatMap(i => i)
        })



        doc.save('soal.pdf')
    }
    







    return (
        <>
            <Dropdown>
                <DropdownTrigger>
                    <IconButton color="primary" variant="shadow" icon={<EllipsisVertical size={16} />} />
                </DropdownTrigger>

                <DropdownMenu>
                    <DropdownSection title={'Actions'}>
                        <DropdownItem onPress={copyState.onOpen}>
                            Copy
                        </DropdownItem>
                        <DropdownItem onPress={printQr}>
                            Download Cover
                        </DropdownItem>
                        <DropdownItem onPress={printSoal}>
                            Download Soal
                        </DropdownItem>
                        <DropdownItem description="" onPress={cancelState.onOpen}>
                            Cancel Schedule
                        </DropdownItem>
                        <DropdownItem description="To end schedule." onPress={closeState.onOpen}>
                            Close
                        </DropdownItem>
                    </DropdownSection>
                </DropdownMenu>
            </Dropdown>

            {/* copy */}
            <CopyTaskModal state={copyState} task={schedule.mastertask} />

            {/* Cancel */}
            <CancelSchedule state={cancelState} schedule={schedule} />

            {/* closing */}
            <CloseSchedule state={closeState} schedule={schedule} />
        
        </>
    )
}

export default ScheduleActions