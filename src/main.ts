import './scss/styles.scss';
import { ProductCatalog } from './components/productCatalog';
import { Customer } from './components/customer';
import { Basket } from './components/basket';
import { apiProducts } from './utils/data';
import { ProductService } from './components/productService';
import { OrderRequest } from './types';
import {Api} from './components/base/Api'
import { API_URL } from './utils/constants';

const api = new Api(API_URL);
const productService = new ProductService(api)

const productModel = new ProductCatalog();

productModel.saveArrProducts(apiProducts.items);

console.log("Вывод всех продуктов из ProductModel:");
console.log(productModel.getArrProducts());
console.log("Вывод продукта по ID из ProductModel:");
const productIdToFind = "854cef69-976d-4c2a-a18c-2aa45046c390";
console.log(productModel.getProductById(productIdToFind));

const foundProduct = productModel.getProductById(productIdToFind);
console.log("Сохранение продукта для детального просмотра в ProductModel:");
if (foundProduct) {
    productModel.saveProductForDetailed(foundProduct);
} else {
    console.log("Продукт с указанным ID не найден.");
}

console.log("Вывод продукта для детального просмотра из ProductModel:");
console.log(productModel.getProductForDetailed());

const customerModel = new Customer();

customerModel.saveDataInModel({
    payment: 'card',
    address: '123 Main St',
    email: 'customer@example.com',
    phone: '123-456-7890'
});
console.log("Вывод данных клиента из CustomerModel:");
console.log(customerModel. getDataCustomer());

console.log("Очистка данных клиента в CustomerModel.");
customerModel.clearDataCustomer();
console.log("Вывод данных клиента после очистки из CustomerModel:");
console.log(customerModel.getDataCustomer());

console.log("Валидация данных клиента:");
console.log(customerModel.validationData());

const basketModel = new Basket();

if (foundProduct) {
    basketModel.addProductInArrBasket(foundProduct);
} else {
    console.log("Продукт с указанным ID не найден, не удалось добавить в корзину.");
}
console.log("Вывод продуктов в корзине из BasketModel:");
console.log(basketModel.getProductsInBasket());

console.log("Общая стоимость продуктов в корзине:");
console.log(basketModel.getPriceProducts());

console.log("Количество продуктов в корзине:");
console.log(basketModel.getColProducts());

console.log("Проверка наличия продукта в корзине по ID:");
console.log(basketModel.checkAvailabilityProductInBasket(productIdToFind));

basketModel.delProductInArrBasket(productIdToFind);
console.log("Вывод продуктов в корзине после удаления продукта из BasketModel:");
console.log(basketModel.getProductsInBasket());

console.log("добавление продукта в корзину из BasketModel:");
if (foundProduct) {
    basketModel.addProductInArrBasket(foundProduct);
} else {
    console.log("Продукт с указанным ID не найден, не удалось добавить в корзину.");
}
console.log(basketModel.getProductsInBasket());

console.log("Очистка корзины в BasketModel.");
basketModel.clearBasket();
console.log("Вывод продуктов в корзине после очистки из BasketModel:");
console.log(basketModel.getProductsInBasket());

async function testConnectionServer() {
    try {
        console.log("Тест сервера");
        console.log("запрос товаров с сервера");
        const productResponse = await productService.getProducts();
        console.log("Успешно");
        console.log(productResponse.items.length);
        console.log(productResponse.items[0]);
    } catch (error) {
        console.log("ошибка работы с сервером")
    }
}

async function testCreateOrder() {
    try {
        const productResponse = await productService.getProducts();
        console.log("тестовый заказ:");
        const testOrder: OrderRequest = {
            payment: 'card',
            email: 'test@test.ru',
            phone: '+79999999999',
            address: 'Pushkina 52',
            total: productResponse.items[0].price || 0,
            items: [productResponse.items[0].id]
        };

        const orderResponse = await productService.createOrder(testOrder)
        console.log("заказ создан: ", orderResponse);
    } catch (error){
        console.log("Ошибка создания заказа")
    }
}

testConnectionServer();
testCreateOrder();


