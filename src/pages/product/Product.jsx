// import React from "react";
// import CardProduct from "../../components/card/card-product";
// import {
//   useGetProductsQuery,
//   useCreateProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
// } from "../../features/product/productSlice2";

// export default function Product() {
//   const { data, isLoading, isError } = useGetProductsQuery();
//   const [createProductForm] = useCreateProductMutation();
//   const [updateProductForm] = useUpdateProductMutation();
//   const [deleteProductForm] = useDeleteProductMutation();

//   // Create product
//   const handleCreateProduct = () => {
//     createProductForm({
//       createProduct: {
//         name: "Cucumber - Organic",
//         description:
//           "Crisp organic cucumbers grown in Siem Reap province. Perfect for fresh salads and cooling drinks.",
//         computerS: {
//           processor: "N/A",
//           ram: "N/A",
//           storage: "N/A",
//           gpu: "N/A",
//           os: "N/A",
//           screenSize: "N/A",
//           battery: "N/A",
//         },
//         stockQuantity: 280,
//         priceIn: 1600,
//         priceOut: 2400,
//         discount: 15,
//         color: [
//           {
//             color: "Fresh Green",
//             images: [
//               "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500",
//             ],
//           },
//         ],
//         thumbnail:
//           "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300",
//         warranty: "5 Days Freshness Guarantee",
//         availability: true,
//         images: [
//           "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=800",
//         ],
//         categoryUuid: "eb115ca4-a6b2-43f7-aa59-2def7e30dd7b",
//         supplierUuid: "fd9d42e3-3afc-43a8-8eb4-7cb4c1c9b411",
//         brandUuid: "8620f990-ef33-495c-b38c-236da90c9b46",
//       },
//     });
//   };

//   // Update
//   const handleUpdateProduct = (uuid) => {
//     updateProductForm({
//       uuid,
//       updateProduct: {
//         name: "Update Cucumber",
//         priceOut: 2850,
//       },
//     });
//   };

//   // Delete
//   const handleDeleteProduct = (uuid) => {
//     if (window.confirm("Do you want to delete this product?")) {
//       deleteProductForm({ uuid });
//     }
//   };

//   if (isLoading) return <p>Loading products...</p>;
//   if (isError) return <p>Error loading products.</p>;

//   console.log("Data:", data);

//   // Adjust depending on API structure
//   const productList = Array.isArray(data)
//     ? data
//     : Array.isArray(data?.data)
//     ? data.data
//     : Array.isArray(data?.products)
//     ? data.products
//     : [];

//   return (
//     <main className="max-w-screen-xl mx-auto">
//       {/* Create button */}
//       <button
//         onClick={handleCreateProduct}
//         className="border p-2 bg-sky-500 text-white mb-5"
//       >
//         Create Product
//       </button>

//       {/* Product list */}
//       <section className="grid grid-cols-4 gap-5">
//         {productList.map((p) => (
//           <div key={p.uuid} className="border p-2">
//             <CardProduct
//               thumbnail={
//                 Array.isArray(p.thumbnail) ? p.thumbnail[0] : p.thumbnail
//               }
//               title={p.name}
//               id={p.uuid}
//             />
//             <div className="flex gap-2 mt-2">
//               <button
//                 onClick={() => handleUpdateProduct(p.uuid)}
//                 className="bg-lime-700 text-white px-2 py-1 rounded"
//               >
//                 Update Product
//               </button>
//               <button
//                 onClick={() => handleDeleteProduct(p.uuid)}
//                 className="bg-pink-800 text-white px-2 py-1 rounded"
//               >
//                 Delete Product
//               </button>
//             </div>
//           </div>
//         ))}
//       </section>
//     </main>
//   );
// }


import React from "react";
import CardProduct from "../../components/card/card-product";
import { useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation} from "../../features/product/productSlice2";

export default function Product() {
  //get prodcut list
  const { data, isLoading, isError } = useGetProductsQuery();

  const [createProductForm] =useCreateProductMutation();
  const [updateProductForm] =useUpdateProductMutation();
  const [deleteProductForm] =useDeleteProductMutation();
 

  // const[createProductForm, {data}] = useCreateProductMutation();

  // const accessToken = getDecryptedAccessToken();
  const handleCreateProduct = () => {
    createProductForm({
      createProduct:{
        name: "Cucumber - Organic",
        description: "Crisp organic cucumbers grown in Siem Reap province. Perfect for fresh salads, traditional ញាំនាង់ and cooling drinks. Pesticide-free and naturally grown.",
        computerS: {
          processor: "N/A",
          ram: "N/A",
          storage: "N/A",
          gpu: "N/A",
          os: "N/A",
          screenSize: "N/A",
          battery: "N/A"
        },
        stockQuantity: 280,
        priceIn: 1600,
        priceOut: 2400,
        discount: 15,
        color: [
          {
            color: "Fresh Green",
            images: ["https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500"]
          }
        ],
        thumbnail: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300",
        warranty: "5 Days Freshness Guarantee",
        availability: true,
        images: [
          "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=800"
        ],
        categoryUuid: "eb115ca4-a6b2-43f7-aa59-2def7e30dd7b",
        supplierUuid: "fd9d42e3-3afc-43a8-8eb4-7cb4c1c9b411",
        brandUuid:"8620f990-ef33-495c-b38c-236da90c9b46"
        
      }
    })
  }

  //update
  const handleUpdateProduct = (uuid) =>{
    updateProductForm({
      uuid,
      updateProduct: {
        name: "Update Cucumber",
        priceOut: 2850,
      },
    });
  };

  //delete
  const handleDeleteProduct = (uuid) => {
    if(window.confirm ("Do u 1 2 delete this prodcut?")){
      deleteProductForm({uuid});
    }
  };

  //
  if(isLoading ) return <p>Loading products...</p>;
  if(isError) return <p>Error loading products.</p>;


  console.log("Data: ", data)

  return (
    <main className="max-w-screen-xl mx-auto">
      {/* create buttton ^168 */}
      <button 
        onClick={handleCreateProduct} 
        className="border p-2 bg-sky-500 text-white mb-5">Create Product</button>
      
      {/* product list */}
      <section className="grid grid-cols-4 gap-5">

        {data?.map((p, index) => (
          <CardProduct key={index} 
          thumbnail={p.thumbnail[0]} 
          title={p.name} id={p.uuid} />
        ))}


        <div className="flex gap-2 mt-2">
          <button 
          onClick={()=> handleUpdateProduct(p.uuid)}
            className="bg-lime-700 text-white px-2 py-1 rounded">Update Product
          </button>
          
          <button 
          onClick={() => handleDeleteProduct(p.uuid)}
          className="bg-pink-800 text-white px-2 py -1 rounded">Delete Product

          </button>
        </div>

      </section>
    </main>
  );
}
