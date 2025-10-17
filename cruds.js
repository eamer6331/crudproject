let title = document.getElementById("title");
let count = document.getElementById("count");
let category = document.getElementById("category");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let tableinput = document.getElementById("table");
let create = document.getElementById("create-btn");
let deletebtn = document.getElementById("deleteall");
let search = document.getElementById("search");
let mood = "create";
let temp;
//calculateprice
function calcprice () {
    let sum = 0;
    sum =
        Number(price.value) +
        Number(taxes.value) +
        Number(ads.value) -
        Number(discount.value);
    if (price.value !== "") {
        total.innerHTML = `total:${sum}`;
        total.style.background = "green";

    } else {
        total.innerHTML = `total:`;
        total.style.background = "red";
    }
}

//create


let product = JSON.parse(localStorage.getItem("product")) || [];

   create.onclick = function () {
       event.preventDefault();
       let newpro = {
             title: title.value,
             price: price.value,
             taxes: taxes.value,
             ads: ads.value,
             discount: discount.value,
             total: total.innerHTML.replace("total:", ""),
             category: category.value,
       };
       if (
         title.value !== "" &&
         price.value !== "" &&
         category.value !== "" &&
         count.value <= 100
       ) {
         if (mood == "create") {
           if (count.value > 1) {
             for (let i = 0; i < count.value; i++) {
               product.push(newpro);
             }
           } else {
             product.push(newpro);
           }
         } else {
           product[temp] = newpro;
           count.style.display = "none";
           mood = "create";
           create.innerHTML = `create`;
           }
           clear();
       }
     
     
     localStorage.setItem("product", JSON.stringify(product));
     showdata();
     
   }; 



//read
function showdata () {
    tableinput.innerHTML = "";
   product.forEach((item, index) => {
     tableinput.innerHTML += `
       <tr>
        <td>${index + 1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button onclick="updaterow(${index})"  id="update">Update</button></td>
        <td><button onclick="deleterow(${index})" id="delete">Delete</button></td>
      </tr>
    `;
   });
    if (product.length > 0) {
          deletebtn.style.display = "block";
          deletebtn.innerHTML = `delete all(${product.length}) `;
        } else {
          deletebtn.style.display = "none";
        }
   
   
    
}
showdata();



//clear

function clear () {
    title.value = '';
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    category.value = "";
    count.value = "";
    total.innerHTML = "total:";
    total.style.background = "red";
}

//delete one row

function deleterow(index)
{
    event.preventDefault();
    product.splice(index, 1);
    localStorage.setItem("product", JSON.stringify(product));
    showdata();
 console.log(index)   
}

//delete all
deletebtn.onclick = () => {
    product = [];
    localStorage.setItem("product", JSON.stringify(product));
    showdata();
}


//update
function updaterow (id) {
    temp = id;
    event.preventDefault();
    let item = product[id];
    title.value = item.title;
    price.value = item.price;
    taxes.value = item.taxes;
    ads.value = item.ads;
    discount.value = item.discount;
    category.value = item.category;
    total.innerHTML = `total:${item.total}`;
    calcprice();
    create.innerHTML = "update";
    mood = "update";
    scrollTo ({
      top: 0,
      behavior: "smooth",
    });

}


//search
let modesearch = "title";
function searchmode (id) {
    event.preventDefault();
  
  tableinput.innerHTML = "";

  
  console.log(id);
  if (id === "searchtitle") {
    modesearch = "title";
  } else {
    modesearch = "category";
  }
search.focus();
  if (modesearch === "title") {
    product.forEach((item, index) => {
      if (
        
        item.title.toLowerCase().includes(search.value.toLowerCase())
      ) {
        tableinput.innerHTML += `
         <tr>
        <td>${index + 1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button onclick="updaterow(${index})" id="update">Update</button></td>
        <td><button onclick="deleterow(${index})" id="delete">Delete</button></td>
      </tr>
`;
      }
    });
  } else {
    product.forEach((item, index) => {
      if (
        
        item.category.toLowerCase().includes(search.value.toLowerCase())
      ) {
        tableinput.innerHTML += `
         <tr>
        <td>${index + 1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button onclick="updaterow(${index})" id="update">Update</button></td>
        <td><button onclick="deleterow(${index})" id="delete">Delete</button></td>
      </tr>
`;
      }
    });
  }


  search.value = "";
  
}
