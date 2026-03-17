var products = [];

var form = document.getElementById("product-form");
var codeInput = document.getElementById("product-code");
var nameInput = document.getElementById("product-name");
var priceInput = document.getElementById("product-price");

var tableBody = document.getElementById("product-table-body");

var editIndex = -1;

form.addEventListener("submit", function (e) {

    e.preventDefault();

    var code = codeInput.value;
    var name = nameInput.value;
    var price = priceInput.value;


    if (code == "") {
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    if (editIndex == -1) {

        for (var i = 0; i < products.length; i++) {

            if (products[i].code == code) {

                alert("Mã sản phẩm đã tồn tại!");
                return;

            }

        }

    }

    if (name == "") {
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if (name.length < 3) {
        alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
        return;
    }

    if (price == "") {
        alert("Giá sản phẩm không được để trống!");
        return;
    }

    if (isNaN(price)) {
        alert("Giá phải là số!");
        return;
    }

    if (price <= 0) {
        alert("Giá phải lớn hơn 0!");
        return;
    }

    if (price < 1000) {
        alert("Giá tối thiểu là 1000!");
        return;
    }


    var product = {
        code: code,
        name: name,
        price: Number(price)
    };

    if (editIndex == -1) {

        products.push(product);

        alert("Thêm sản phẩm thành công!");

    } else {

        products[editIndex] = product;

        alert("Sửa sản phẩm thành công!");

        editIndex = -1;

    }


    codeInput.value = "";
    nameInput.value = "";
    priceInput.value = "";


    showProducts();

});

function showProducts() {

    tableBody.innerHTML = "";

    for (var i = 0; i < products.length; i++) {

        var p = products[i];

        var tr = document.createElement("tr");

        tr.innerHTML =
            "<td>" + (i + 1) + "</td>" +
            "<td>" + p.code + "</td>" +
            "<td>" + p.name + "</td>" +
            "<td>" + p.price.toLocaleString() + " đ</td>" +
            "<td>" +
            "<button onclick='editProduct(" + i + ")'>Sửa</button> " +
            "<button onclick='deleteProduct(" + i + ")'>Xóa</button>" +
            "</td>";

        tableBody.appendChild(tr);

    }

}

function deleteProduct(index) {

    var ok = confirm("Bạn có chắc muốn xóa không?");

    if (ok == true) {

        products.splice(index, 1);

        showProducts();

    }

}

function editProduct(index) {

    var p = products[index];

    codeInput.value = p.code;
    nameInput.value = p.name;
    priceInput.value = p.price;

    editIndex = index;

}