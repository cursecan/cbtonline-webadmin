import React from 'react'
import SubKelasCreateModal from './SubKelasCreateModal'

const TableActions = ({kelas}) => {
  return (
    <div className='flex justify-end'>
        <SubKelasCreateModal kelas={kelas} />
    </div>
  )
}

export default TableActions