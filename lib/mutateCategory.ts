export const mutateCategory = (category:number) =>{
    switch(category){
        case 1:
            return 'Hoodie'
        case 2:
            return 'Unisex'
        case 3:
            return 'Pants'
        default:
            return 'Hoodie'
    }
}