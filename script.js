 const mobiles = [
    {name:"iPhone 16 Pro", price:"$999", image:"3245r877.jpg "},
    {name:"Samsung S25 Ultra", price:"$1099", image:"243215.jpg"},
    {name:"Google Pixel 9", price:"$899", image:"a6jneki.jpg"},
    {name:"OnePlus 13", price:"$799", image:"tfrsnydc.jpg"},
    {name:"Xiaomi 15", price:"$699", image:"dcf gt.jpg"},
    {name:"Oppo Find X8", price:"$899", image:"jru6lu.jpg"},
    {name:"Vivo X200", price:"$799", image:"ggggggg.jpg"},
    {name:"Realme GT", price:"$599", image:" ertkyu.jpg"},
    {name:"iPhone 15", price:"$899", image:"fnhygbf.jpg"},
    {name:"Samsung A56", price:"$499", image:" fdsfg.jpg"},
    {name:"Tecno Camon", price:"$299", image:"dyhn.jpg "},
    {name:"Infinix Zero", price:"$349", image:"hg hjr.jpg"},
    {name:"Nokia X50", price:"$399", image:"eswcdh.jpg"},
    {name:"Motorola Edge", price:"$649", image:"download.jpg"},
    {name:"Huawei P70", price:"$799", image:"123one.jpg"},
    {name:"Honor Magic", price:"$899", image:"images.jpg "},
    {name:"Sony Xperia", price:"$999", image:"wavfjy.jpg"},
    {name:"Asus ROG Phone", price:"$1199", image:"xvcdyfr.jpg"},
    {name:"Redmi Note", price:"$299", image:"y6frb.jpg"},
    {name:"Poco X7", price:"$349", image:"ybmh n.jpg"}
];

const products = document.getElementById("products");

mobiles.forEach(phone => {
    products.innerHTML += `
    <div class="card">
        <img src="${phone.image}" alt="${phone.name}">
        <div class="card-content">
            <h3>${phone.name}</h3>
            <p class="price">${phone.price}</p>
            <button onclick="buyNow('${phone.name}')">
                Buy Now
            </button>
        </div>
    </div>
    `;
});

function buyNow(phone){
    alert(phone + " added to cart!");
}   