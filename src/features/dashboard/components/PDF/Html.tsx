export const generateReportHTML = (categories: Array<{ id: number; name: string }>, products: Array<{ id: number; name: string; categoryId: number; imageUrl: string }>) => {
    const categoryRows = categories.map(category => {
        const relatedProducts = products.filter(product => product.categoryId === category.id)
            .map(product => `
                <tr>
                    <td>${product.name}</td>
                    <td><img src="${product.imageUrl}" alt="${product.name}" style="max-width:100px;max-height:100px;"></td>
                </tr>
            `).join('');

        return `
            <tr>
                <td colspan="2"><h2>${category.name}</h2></td>
            </tr>
            ${relatedProducts}
        `;
    }).join('');

    return `
        <!DOCTYPE html>
        <html>
            <head>
                <title>Product Report</title>
                <style>
                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }
                    th, td {
                        border: 1px solid black;
                        padding: 8px;
                        text-align: left;
                    }
                </style>
            </head>
            <body>
                <h1>Product Report</h1>
                <table>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Image</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${categoryRows}
                    </tbody>
                </table>
            </body>
        </html>
    `;
};

const categories = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
];

const products = [
    { id: 1, name: 'Laptop', categoryId: 1, imageUrl: 'https://example.com/laptop.png' },
    { id: 2, name: 'Smartphone', categoryId: 1, imageUrl: 'https://example.com/smartphone.png' },
    { id: 3, name: 'Novel', categoryId: 2, imageUrl: 'https://example.com/novel.png' },
];

export const reportHTML = generateReportHTML(categories, products);
console.log(reportHTML);
