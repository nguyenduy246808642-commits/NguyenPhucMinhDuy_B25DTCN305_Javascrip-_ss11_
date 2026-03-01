let products = [
    { id: "P01", name: "Laptop Macbook Pro M3", price:2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây Logitech", price:45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price:95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell ultraSharp", price:450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price:350, category: "Phụ kiện", inStock: true },
];
    const productFound = products.find(item => item.id == "P03");
    if (productFound){
        console.log(productFound);
    } else{
        console.log("Không tìm thấy sản phẩm");
    }

    const isValidPrice = products.every(item => item.price > 0);

    if (isValidPrice){
        console.log("Dữ liệu bảng giá hợp lệ ");
    } else{
        console.log(" sản phẩm chưa cập nhật giá");
    }

    const catalogDisplay = products.map(item => {
    const status = item.inStock ?"Còn hàng":"Hết hàng";
        return `${item.name} - Giá: ${item.price} |Trạng thái: ${status}`;
    }); 

console.log(catalogDisplay);

