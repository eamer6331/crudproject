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
// حساب السعر
function calcprice() {
  
        let sum = 0;

        if (price.value !== "") {
          sum =
            Number(price.value) +
            Number(taxes.value) +
            Number(ads.value) -
            Number(discount.value);
          total.innerHTML = `total:${sum}`;
          total.style.background = "green";
        } else {
          total.style.background = "red";
          total.innerHTML = `total:`;
        }
      };


//create
let product = JSON.parse(localStorage.getItem("product")) || [];

create.onclick = (event) => {
  event.preventDefault();
  let newpro = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML.replace("total:", ""),
    count: count.value,
    category: category.value,
  };
  if (title.value !== "" &&price.value!==""&&category.value!==""&&count.value<=100) {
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
      create.innerHTML = `create`;
      mood = "create";
      count.style.display = "block";
    }
    cleardata();
  }
  localStorage.setItem("product", JSON.stringify(product));
  
  showdata();
};
//clear
function cleardata() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  count.value = "";
  category.value = "";
   total.innerHTML = "total:";
   total.style.background = "red";
  
  
}
//read
function showdata() {
  tableinput.innerHTML = "";
  if (search.value === "") {
   product.forEach((item, index) => {
     tableinput.innerHTML += `
      <tr>
        <td>${index+1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button id="update" onclick="updaterow(${index})">Update</button></td>
        <td><button id="delete" onclick="deleterow(${index})">Delete</button></td>
      </tr>`;
   });
}
 

  if (product.length > 0) {
    deletebtn.style.display = "block";
    deletebtn.innerHTML = `delete all (${product.length})`;
  } else {
    deletebtn.style.display = "none";
  }
}
showdata();

//delete onerow
function deleterow(index) {
  product.splice(index, 1);
  localStorage.setItem("product", JSON.stringify(product));
  showdata();
}
//delete all row
deletebtn.onclick = alldelete;
function alldelete() {
  product = [];
  localStorage.setItem("product", JSON.stringify(product));
  showdata();
}
//update
function updaterow (index) {
    event.preventDefault();
  temp = index;
  let item = product[index];
  title.value = item.title;
  price.value = item.price;
  taxes.value = item.taxes;
  ads.value = item.ads;
  discount.value = item.discount;
  category.value = item.category;
  total.innerHTML = `total:${item.total}`;

  calcprice();
  count.style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
  console.log("hello");
  create.innerHTML = `update`;
  mood = "update";
}
//filter
let modesearch = "title";
let inputtable = "";

function searchmode(id) {
  event.preventDefault();
  if (id == "searchtitle") {
    modesearch = "title";
  } else {
    modesearch = "category";
  }

  search.focus();
  tableinput.innerHTML = ""; 
  if (modesearch == "title") {
    product.forEach((item, index) => {
      if (item.title.toLowerCase().includes(search.value.toLowerCase())) {
        tableinput.innerHTML += `
      <tr>
        <td>${index+1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button id="update" onclick="updaterow(${index})">Update</button></td>
        <td><button id="delete" onclick="deleterow(${index})">Delete</button></td>
      </tr>`;
      }
    });
  } else {
    product.forEach((item, index) => {
      if (item.category.toLowerCase().includes(search.value.toLowerCase())) {
        tableinput.innerHTML += `
      <tr>
        <td>${index+1}</td>
        <td>${item.title}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}%</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button id="update" onclick="updaterow(${index})">Update</button></td>
        <td><button id="delete" onclick="deleterow(${index})">Delete</button></td>
      </tr>`;
      }
    });
  }

  search.value = "";
  
}


