import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react"

const SoalSchedule = ({soal}) => {    
    return (
        <div className="space-y-3">
            <div className="italic">* Soal ({soal?.results.length})</div>
            <Table hideHeader>
                <TableHeader>
                    {/* <TableColumn>No</TableColumn> */}
                    <TableColumn>Soal</TableColumn>
                </TableHeader>
                <TableBody>
                    {
                        soal?.results?.map((i, index) => {
                            return (
                                <TableRow key={index}>
                                    {/* <TableCell valign="top">{index+1}</TableCell> */}
                                    <TableCell>
                                        <div className="space-y-3">
                                            <div className="space-y-3">
                                                <div className="">{i.pertanyaan }</div>
                                                {
                                                    i.image && (
                                                        <div className="flex justify-center">
                                                            <div className="">
                                                                <img src={i.image} className="h-full w-auto" alt="" />
                                                            </div>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                            <div className="flex flex-col ml-4">
                                                {
                                                    i.option_soal.map((op, opIndex) => {
                                                        return (
                                                            <div key={opIndex} className="flex gap-2">
                                                                <div className="lowercase text-foreground">{String.fromCharCode(97+opIndex)}.</div>
                                                                <div className="text-foreground">{op.text}</div>
                                                            </div>
                                                        )
                                                    })
                                                }
                                            </div>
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

export default SoalSchedule