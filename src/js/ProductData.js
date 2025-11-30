const baseURL = import.meta.env.VITE_SERVER_URL;

export default class ProductData {
    constructor() {
        // no need for category/path in constructor now
    }

    async getData(category) {
        try {
            const response = await fetch(`${baseURL}products/search/${category}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log("Data from API:", data); // Debug
            return data.Result; // Return the product array
        } catch (error) {
            console.error("Error fetching products:", error);
            return [];
        }
    }

    async findProductById(id) {
        try {
            const response = await fetch(`${baseURL}product/${id}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data.Result;
        } catch (error) {
            console.error("Error fetching product by ID:", error);
            return null;
        }
    }
}
