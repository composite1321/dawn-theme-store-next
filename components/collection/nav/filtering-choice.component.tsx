import { IELState } from '@/hooks/state/useCollectionNavMenu';
import React from 'react'
import { mutateCategory } from '@/lib/mutateCategory';

interface FilteringChoiceProps{
    items:IELState[];
}
const FilteringChoice:React.FC<FilteringChoiceProps> = ({items}) => {
  return (
    <div className="collection-nav-column w-max flex gap-5 items-center">
        <p className='font-bold'>Choice:</p>
        <div className='ml-2 flex gap-5'>{items && items.map((f:IELState,i:number) => <p className='w-max' key={`filtering-choice-key-${i}`}>{f?.name} <span className='block font-bold w-max'>{mutateCategory(f?.category)}</span></p>)}</div>
    </div>
  )
}

export default FilteringChoice
