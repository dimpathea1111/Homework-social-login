
// RTK query
import { apiSlice } from "../api/apiSlice";

// NOTE: these are the _SAME_ API reference!
const productApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query({
      query: () => ({
        url: "/products",
        method: "GET"
      })
    }),
    getProductById: build.query({
      query: (id) => ({
        url: `/products/${id}`,
        method: "GET"
      }),
    }),
    //
    CreateProduct: build.mutation({
      query: (createProduct) => ({
        url: `/products`,
        method: "POST",

        body: createProduct
       
      }),
    }),
    
    //
    UpdateProduct: build.mutation({
      query: (uuid, updateProduct) => ({
        url: `/products/${uuid}`,
        method: "PUT",

        body: updateProduct
       
      })
    }),

    //
    DeleteProduct: build.mutation({
      query: ({uuid}) => ({
        url: `/products/${uuid}`,
        method: "DELETE",

        body: DeleteProduct
       
      })
    })
  })
});

export const { 
  useGetProductsQuery, 
  useGetProductByIdQuery ,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation
} = productApi;


