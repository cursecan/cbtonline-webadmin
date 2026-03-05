import dayjs from "dayjs"

export const formatFullDate = (d) => {
    return dayjs(d).format('DD MMM YYYY, HH:mm')
}