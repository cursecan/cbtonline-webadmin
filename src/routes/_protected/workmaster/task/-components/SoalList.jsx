import OpsiList from "./OpsiList";
import EmptySoal from "./EmptySoal";
import CreateSoalModal from "./soal/CreateSoalModal";
import { useParams } from "@tanstack/react-router";
import EditSoalModal from "./soal/EditSoalModal";
import DeleteSoalModal from "./soal/DeleteSoalModal";
import UploadImageSoal from "./soal/UploadImageSoal";

const SoalList = ({soals}) => {
    const { id } = useParams({from: '/_protected/workmaster/task/$id'})

    if (soals?.results.length === 0) {
        return <EmptySoal taskId={id} />
    }


    return (
        <div className="">
            <div className="space-y-6">
                {
                    soals?.results.map((i,index) => {
                        return (
                            <div key={index}>
                                <div className="justify-between flex">
                                    <div className=" text-foreground-500">
                                        Soal {index+1}
                                    </div>
                                    <div className="flex">
                                        <DeleteSoalModal soal={i} />
                                        <EditSoalModal soal={i} />
                                        <UploadImageSoal soal={i} />
                                    </div>
                                </div>
                                <div>
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <div className="">{i.pertanyaan}</div>
                                            {
                                                i.thumbnail && <div className="flex justify-center">
                                                    <img src={i.image} className="w-auto h-full" alt="alt" />
                                                </div>
                                            }
                                        </div>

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