import OpsiList from "./OpsiList";
import EmptySoal from "./EmptySoal";
import CreateSoalModal from "./soal/CreateSoalModal";
import { useParams } from "@tanstack/react-router";
import EditSoalModal from "./soal/EditSoalModal";
import DeleteSoalModal from "./soal/DeleteSoalModal";

const SoalList = ({soals=[]}) => {
    const { id } = useParams({from: '/_protected/workmaster/task/$id'})

    if (soals?.length === 0) {
        return <EmptySoal taskId={id} />
    }


    return (
        <div className="">
            <div className="space-y-6">
                {
                    soals.map((i,index) => {
                        return (
                            <div key={index}>
                                <div className="justify-between flex">
                                    <div className=" text-foreground-500">
                                        Soal {index+1}
                                    </div>
                                    <div className="flex gap-2">
                                        <DeleteSoalModal soal={i} />
                                        <EditSoalModal soal={i} />
                                    </div>
                                </div>
                                <div>
                                    <div className="space-y-6">
                                        <div className="">{i.pertanyaan}</div>
                                        <OpsiList soal={i} />
                                    </div>
                                </div>
                            </div>

                        )
                    })
                }
            </div>
            <div className="mt-4">
                <CreateSoalModal taskId={id} />
            </div>
        </div>
    )
}

export default SoalList