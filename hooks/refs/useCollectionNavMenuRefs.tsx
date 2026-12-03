import React, { useRef } from 'react'

const useCollectionNavMenuRefs = () => {

  const availabiltyMenuRef = useRef<HTMLDivElement>(null)
  const priceMenuRef = useRef<HTMLDivElement>(null)
  const colorMenuRef = useRef<HTMLDivElement>(null)
  const bestSellingMenuRef = useRef<HTMLDivElement>(null)
  const productsMenuRef = useRef<HTMLDivElement>(null)

  return {
    availabiltyMenuRef,
    priceMenuRef,
    colorMenuRef,
    bestSellingMenuRef,
    productsMenuRef
  }
}

export default useCollectionNavMenuRefs
