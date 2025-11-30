import ProductData from '../js/ProductData.js';
import ProductList from '../js/ProductList.js';
import { loadHeaderFooter, getParam } from '../js/utils.mjs';

loadHeaderFooter();

const category = getParam('category');
console.log("Category:", category); // Debug

const dataSource = new ProductData();
const listElement = document.querySelector('.product-list');

const myList = new ProductList(category, dataSource, listElement);

(async () => {
    try {
        await myList.init();
        console.log("Products rendered!");
    } catch (error) {
        console.error("Error rendering products:", error);
    }
})();
