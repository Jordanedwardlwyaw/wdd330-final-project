export default class ProductList {
    constructor(category, dataSource, element) {
        this.category = category;
        this.dataSource = dataSource;
        this.element = element;
    }

    async init() {
        const products = await this.dataSource.getData(this.category);
        this.render(products);
    }

    render(products) {
        this.element.innerHTML = '';

        if (!products || products.length === 0) {
            this.element.innerHTML = `<p>No products found in this category.</p>`;
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <a href="../product_detail/index.html?id=${product.ID}">
                    <img src="${product.PrimaryMedium}" alt="${product.Name}" />
                    <h3>${product.Name}</h3>
                    <p>$${product.Price}</p>
                </a>
            `;
            this.element.appendChild(card);
        });
    }
}
