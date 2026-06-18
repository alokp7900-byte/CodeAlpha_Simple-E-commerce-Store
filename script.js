let products=[

{
name:"Nike Shoes",
price:2500,
image:"https://via.placeholder.com/200"
},

{
name:"T-Shirt",
price:800,
image:"https://via.placeholder.com/200"
},

{
name:"Smart Watch",
price:3500,
image:"https://via.placeholder.com/200"
}

];


let cart=[];



function showHome(){


let app=document.getElementById("app");


app.innerHTML=`

<h2>Products</h2>

<div class="products">

${products.map((p,index)=>`

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>


<button onclick="details(${index})">
Product Details
</button>


<button onclick="addCart(${index})">
Add Cart
</button>


</div>

`).join("")}


</div>

`;

}





function details(index){


let p=products[index];


document.getElementById("app").innerHTML=`

<div class="card">

<h2>${p.name}</h2>

<img src="${p.image}">

<h3>Price ₹${p.price}</h3>


<button onclick="addCart(${index})">
Add To Cart
</button>


<button onclick="showHome()">
Back
</button>


</div>

`;

}




function addCart(index){


cart.push(products[index]);


alert("Product Added To Cart");


}



function showCart(){


let total=0;


document.getElementById("app").innerHTML=`

<div class="cart">

<h2>Your Cart</h2>


${cart.map(item=>{


total+=item.price;


return `

<p>
${item.name} - ₹${item.price}
</p>

`

}).join("")}



<h3>
Total: ₹${total}
</h3>


<button onclick="placeOrder()">
Place Order
</button>


</div>

`;

}



function placeOrder(){

alert("Order Placed Successfully");


cart=[];

showHome();

}




function showLogin(){


document.getElementById("app").innerHTML=`

<h2>User Login</h2>


<input placeholder="Email">


<input placeholder="Password" type="password">


<button>
Login
</button>


<h3>
New User? Register
</h3>


`;

}




// Load home page first

showHome();