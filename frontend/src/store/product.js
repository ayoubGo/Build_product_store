import { create} from "zustand";


export const useProductStore = create((set) => ({
    products : [],
    setProducts : (products) => set({ products }), 
    createProduct : async (newProduct) => {
        if(!newProduct.name || !newProduct.price || !newProduct.image){
            return ({success: false, message : "Please fill in all fields"})
        }
        const res = await fetch("/api/products", {
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify(newProduct) ,
        })

        const data = await res.json();
        set((state) => ({products: [...state.products, data.data]}));
        return {success : true, message : "Product created successfully"}
    },
    fetchProducts: async () => {
        const res = await fetch("/api/products");
        const data = await res.json(); 
        set({ products: data.data})
    },
    deleteProduct : async (pro_id) => {
        const res = await fetch(`/api/products/${pro_id}`,
            {method : "DELETE"

            });
        const data = await res.json();
        if(!data.success) return {success: false, message: data.message }

        // update the ui immmediatly without needing a refresh

        set((state) => ({products: state.products.filter((product) => product._id != pro_id)
        }));
        return {success :true, message : data.message};
    },
    updateProduct :async (pid, updateProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method : "PUT",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(updateProduct),
        });
        const data = await res.json();
        if (!data.success) return {success: false, message: data.message};
        // Update the UI immediately, without needing a refresh
        set(state => ({
            products : state.products.map(product => product._id === pid ? data.data : product)
        }));
    }


})) 

