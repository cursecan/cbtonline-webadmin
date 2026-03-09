
import { Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/react'
import { createFileRoute } from '@tanstack/react-router'
import KelasCreateModal from './-components/KelasCreateModal'
import { useQuery } from '@tanstack/react-query'
import { kelasService } from '../../../../service/master/kelas.service'
import TableActions from './-components/TableActions'

export const Route = createFileRoute('/_protected/master/kelas/')({
  component: RouteComponent,
})

function RouteComponent() {
  const {data: dataKelas} = useQuery({
    queryKey: ['kelas-list'],
    queryFn: async () => kelasService.getList(),
    select: (data) => {
      return data.data.results
    },
    initialData: []
  })

  console.log(dataKelas);
  


  return (
    <div className="">
        <div className="flex flex-col gap-6">
          <div className="px-6 flex gap-4 items-center">
                {/* <Clock10Icon size={30} /> */}
                <div className="">
                    <div className="text-2xl font-bold text-secondary">Master Kelas</div>
                    <div className="">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, ut?</div>
                </div>
            </div>
        </div>

        <div className="px-6 mt-10 space-y-6">
          <div className="">
            <KelasCreateModal />
          </div>

          <Table>
            <TableHeader>
              {/* <TableColumn>
                No
              </TableColumn> */}
              <TableColumn>
                Kelas
              </TableColumn>
              <TableColumn>
                Ruang/ SubKelas
              </TableColumn>
              <TableColumn>
                Actions
              </TableColumn>
            </TableHeader>
            <TableBody>
              {
                dataKelas?.map((i, index) => {
                  return (
                    <TableRow key={index}>
                      {/* <TableCell>
                        { index + 1}
                      </TableCell> */}
                      <TableCell>{i.display_kelas}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {
                            i.subkelas_kelas.map(k => {
                              return (
                                <Chip size='sm' key={k.id}>{k.display_kelas}</Chip>
                              )
                            })
                          }
                        </div>
                      </TableCell>
                      <TableCell>
                        <TableActions kelas={i} />
                      </TableCell>
                    </TableRow>
                  )
                })
              }
            </TableBody>
          </Table>
        </div>
    </div>
  )
}
