import { createFileRoute } from '@tanstack/react-router'
import CreateGuruModal from './-components/CreateGuruModal'
import { Avatar, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { guruService } from '../../../../service/master/guru.service'
import { getFallbackName } from '../../../../lib/common'

export const Route = createFileRoute('/_protected/master/pengajar/')({
  component: RouteComponent,
})

function RouteComponent() {
  const {data: dataGuru} = useQuery({
    queryKey: ['guru-list'],
    queryFn: async () => {
      return guruService.list()
    },
    select: (data) => {
      return data.data.results
    },
    initialData: []
  })

  console.log(dataGuru);
  

  return (
    <div className="">
      <div className="px-6 gap-6">
            {/* <Clock10Icon size={30} /> */}
            <div className="">
                <div className="text-2xl font-bold text-secondary">Guru / Pengajar</div>
                <div className="">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, ut?</div>
            </div>


            <div className="space-y-5 mt-10">
              <div className="">
                <CreateGuruModal />
              </div>

              <Table>
                <TableHeader>
                  <TableColumn>
                    Pengajar
                  </TableColumn>
                </TableHeader>
                <TableBody>
                  {
                    dataGuru?.map(i => {
                      return (
                        <TableRow key={i.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                            <Avatar fallback={getFallbackName(i.user.display_name)} />
                              <div className="">
                                <div className="capitalize">{i.user.display_name}</div>
                                <div className="text-orange-600">@{i.user.username}</div>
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
        </div>
    </div>
  )
}
