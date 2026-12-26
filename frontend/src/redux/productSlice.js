import { createSlice } from "@reduxjs/toolkit";


const productSlice =createSlice ({
    name: 'product',
    initialState: {
        products: [],
        
    },
    reducers: {
        //action
        setProducts: (state, action) => {
            state.products = action.payload
        }
    }
})

export const { setProducts,setCart } = productSlice.actions
export default productSlice.reducer