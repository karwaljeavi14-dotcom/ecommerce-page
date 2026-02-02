let products = [
    { name: "Laptop",
         price: 50000,
          rating: 5,
           category: "electronics",
           image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
           
    { name: "Mobile Phone",
         price: 25000,
          rating: 4, 
          category: "electronics", 
          image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" },

    { name: "Headphones", 
        price: 3000, 
        rating: 4, 
        category: "electronics", 
        image: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },

    { name: "T.V.", price: 80000, rating: 5, category: "electronics", image: "https://plus.unsplash.com/premium_photo-1681236323432-3df82be0c1b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHZ8ZW58MHx8MHx8fDA%3D" },
    { name: "Microwave", price: 15000, rating: 4, category: "electronics", image: "https://plus.unsplash.com/premium_photo-1673439305380-79947d273735?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWljcm93YXZlfGVufDB8fDB8fHww" },
    { name: "Fridge", price: 50000, rating: 5, category: "electronics", image: "https://images.unsplash.com/photo-1721613877687-c9099b698faa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZnJpZGdlfGVufDB8fDB8fHww" },
    { name: "LED", price: 200, rating: 4, category: "electronics", image: "https://images.unsplash.com/photo-1532007271951-c487760934ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVkJTIwbGlnaHR8ZW58MHx8MHx8fDA%3D" },
    {name: "Hair-Dryer", price:2000, rating:3, category: "electronics",  image: "https://images.unsplash.com/photo-1727364438136-6edc10ef0a52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMGRyeWVyfGVufDB8fDB8fHww"},

    { name: "T-Shirt", price: 800, rating: 3, category: "clothing", image: "https://plus.unsplash.com/premium_photo-1718913936342-eaafff98834b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dCUyMHNoaXJ0fGVufDB8fDB8fHww" },
    { name: "Shoes", price: 2500, rating: 4, category: "clothing", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Jeans", price: 1200, rating: 3, category: "clothing", image: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amVhbnN8ZW58MHx8MHx8fDA%3D" },
    { name: "Jacket", price: 3500, rating: 4, category: "clothing", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amFja2V0fGVufDB8fDB8fHww" },
    { name: "Kurti", price: 2800, rating: 4, category: "clothing", image: "https://images.unsplash.com/photo-1741847639057-b51a25d42892?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a3VydGl8ZW58MHx8MHx8fDA%3D" },
    { name: "Hoodie", price: 1500, rating: 3, category: "clothing", image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9vZGllfGVufDB8fDB8fHww" },

    { name: "Book", price: 400, rating: 5, category: "stationary", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym9va3xlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Notebook", price: 200, rating: 4, category: "stationary", image: "https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bm90ZWJvb2t8ZW58MHx8MHx8fDA%3D" },
    { name: "Pen", price: 20, rating: 5, category: "stationary", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVufGVufDB8fDB8fHww" },
    { name: "Pencil-Box", price: 300, rating: 4, category: "stationary", image: "https://images.unsplash.com/photo-1646534607539-6355deaf495c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVuY2lsJTIwYm94fGVufDB8fDB8fHww" },
    { name: "Cardboard", price: 200, rating: 5, category: "books", image: "https://images.unsplash.com/photo-1599498448014-81d90414c50a?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "School-Bag", price: 1200, rating: 4, category: "books", image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Nob29sJTIwYmFnfGVufDB8fDB8fHww" },

];

function displayProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ${product.rating}</p>
            <p>Category: ${product.category}</p>
        `;
        container.appendChild(div);
    });
}

displayProducts(products);

document.getElementById("sortOption").addEventListener("change", function () {
    let sorted = [...products];
    let value = this.value;

    if (value === "priceAsc") sorted.sort((a, b) => a.price - b.price);
    if (value === "priceDesc") sorted.sort((a, b) => b.price - a.price);
    if (value === "nameAsc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (value === "ratingDesc") sorted.sort((a, b) => b.rating - a.rating);

    displayProducts(sorted);
});
document.getElementById("categoryFilter").addEventListener("change", function () {
    let category = this.value;

    if (category === "all") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
});
