import './scss/styles.scss';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductService } from './components/ProductService';
import {Api} from './components/base/Api'
import { API_URL } from './utils/constants';
import { EventEmitter } from './components/base/Events';
import { Header } from './components/view/Header';
import { Gallery } from './components/view/Gallery';
import { ProductCardCatalog } from './components/view/cards/ProductCardCatalog';
import { cloneTemplate, ensureElement } from './utils/utils';
import { ProductCardPreview } from './components/view/cards/ProductCardPreview';
import { ModalView } from './components/view/ModalView';
import type { IProduct, BuyerChangeEvent } from './types';
import { Basket } from './components/Basket';
import { BasketView } from './components/view/modals/BasketView';
import { ProductCardBasket } from './components/view/cards/ProductCardBasket';
import { OrderView } from './components/view/forms/OrderView';
import { ContactsView } from './components/view/forms/ContactsView';
import type { OrderRequest } from './types';
import { SuccessView } from './components/view/modals/SuccessView';
import { Customer } from './components/Customer';

const api = new Api(API_URL);
const productService = new ProductService(api);
const events = new EventEmitter();
const productModel = new ProductCatalog(events);
const basketModel = new Basket(events);
const customerModel = new Customer(events);

const header = new Header(events, ensureElement('.header'));

const gallery = new Gallery(ensureElement('.gallery'));
const modal = new ModalView(ensureElement('#modal-container'), events);
const basketView = new BasketView(
    cloneTemplate<HTMLElement>('#basket'),
    events
);
const orderView = new OrderView(
    cloneTemplate<HTMLElement>('#order'),
    events
);
const contactsView = new ContactsView(
    cloneTemplate<HTMLElement>('#contacts'),
    events
);
const previewView = new ProductCardPreview(
    cloneTemplate<HTMLElement>('#card-preview'),
    events
);
const successView = new SuccessView(
    cloneTemplate<HTMLElement>('#success'),
    events
);

let previewProductId: string | null = null;

function getOrderFormValidation(errors = customerModel.validationData().errors) {
    const { payment, address } = errors;

    return {
        valid: !payment && !address,
        errors: {
            ...(payment ? { payment } : {}),
            ...(address ? { address } : {})
        }
    };
}

function getContactsFormValidation(errors = customerModel.validationData().errors) {
    const { email, phone } = errors;

    return {
        valid: !email && !phone,
        errors: {
            ...(email ? { email } : {}),
            ...(phone ? { phone } : {})
        }
    };
}

function renderBasketContent(): HTMLElement {
    const products = basketModel.getProductsInBasket();

    const cards = products.map((product, index) => {
        const card = new ProductCardBasket(
            cloneTemplate<HTMLElement>('#card-basket'),
            () => events.emit('basket:remove', { product })
        );
        return card.render({
            title: product.title,
            price: product.price,
            index: index + 1
        });
    });

    return basketView.render({
        items: cards,
        price: basketModel.getPriceProducts(),
        disabled: products.length === 0
    });
}

events.on('buyer:changed', () => {
    const buyer = customerModel.getDataCustomer();
    const errors = customerModel.validationData().errors;

    orderView.render({
        payment: buyer.payment,
        address: buyer.address,
        ...getOrderFormValidation(errors)
    });
    contactsView.render({
        email: buyer.email,
        phone: buyer.phone,
        ...getContactsFormValidation(errors)
    });
});

events.on('order:clicked', () => {
    const buyer = customerModel.getDataCustomer();
    modal.render({
        content: orderView.render({
            payment: buyer.payment,
            address: buyer.address,
            ...getOrderFormValidation()
        })
    });

    modal.open();
});

events.on('order:submit', () => {
    const buyer = customerModel.getDataCustomer();

    modal.render({
        content: contactsView.render({
            email: buyer.email,
            phone: buyer.phone,
            ...getContactsFormValidation()
        })
    });
});

events.on('contacts:submit', async () => {
    const buyer = customerModel.getDataCustomer();
    const request: OrderRequest = {
        ...buyer,
        total: basketModel.getPriceProducts(),
        items: basketModel.getProductsInBasket().map((product) => product.id)
    };

    try {
        const response = await productService.createOrder(request);
        modal.render({
            content: successView.render({ total: response.total })
        });
        basketModel.clearBasket();
        customerModel.clearDataCustomer();
    } catch (error) {
        console.error('Не удалось отправить заказ', error);
        contactsView.render({
            errors: {
                email: 'Не удалось сформировать заказ. Ппоробуйте еще раз'
            }
        });
    }
});

events.on('success:close-clicked', () => modal.close());

events.on('basket:changed', () => {
    header.render({ counter: basketModel.getColProducts() });
    renderBasketContent();
    if (previewProductId) {
        const product = productModel.getProductForDetailed();
        if (!product) throw new Error('Товар предпросмотра не найден в каталоге');

        const unavailable = product.price === null;
        const inBasket = basketModel.checkAvailabilityProductInBasket(product.id);

        previewView.render({
            buttonDisabled: unavailable,
            buttonText: unavailable
                ? 'Недоступно'
                : inBasket
                    ? 'Удалить из корзины'
                    : 'Купить'
        });
    }
});

events.on('basket:clicked', () => {
    modal.render({ content: basketView.render() });
    modal.open();
});

events.on('modal:close', () => {
    previewProductId = null;
});

events.on<{ id: string }>('basket:add', ({ id }) => {
    const product = productModel.getProductById(id);
    if (product) {
        basketModel.addProductInArrBasket(product);
    }
});

events.on<{ id: string }>('basket:toggle', ({ id }) => {
    if (basketModel.checkAvailabilityProductInBasket(id)) {
        basketModel.delProductInArrBasket(id);
    } else {
        const product = productModel.getProductById(id);
        if (!product) throw new Error('Товар для корзины не найден');

        basketModel.addProductInArrBasket(product);
    }

    modal.close();
});

events.on<{ product: IProduct }>('card:select', ({ product }) => {
    productModel.saveProductForDetailed(product);
});

events.on<{ product: IProduct }>('basket:remove', ({ product }) => {
    basketModel.delProductInArrBasket(product.id);
});

events.on('product:selected', () => {
    const product = productModel.getProductForDetailed();
    if (!product) throw new Error('Не выбран товар для предпросмотра');

    previewProductId = product.id;

    const inBasket = basketModel.checkAvailabilityProductInBasket(product.id);
    const unavailable = product.price === null;

    modal.render({
        content: previewView.render({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            description: product.description,
            buttonDisabled: unavailable,
            buttonText: unavailable
                ? 'Недоступно'
                : inBasket
                    ? 'Удалить из корзины'
                    : 'Купить'
        })
    });

    modal.open();
});

events.on('catalog:changed', () => {
    const products = productModel.getArrProducts();

    const cards = products.map((product) => {
        const card = new ProductCardCatalog(
            cloneTemplate<HTMLElement>('#card-catalog'),
            () => events.emit('card:select', { product })
        );
        return card.render({
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category
        });
    });

    gallery.render({ catalog: cards });
});

events.on<BuyerChangeEvent>('buyer:change', ({ field, value }) => {
    switch (field) {
        case 'address':
            customerModel.saveDataInModel({ address: value });
            break;
        case 'email':
            customerModel.saveDataInModel({ email: value });
            break;
        case 'phone':
            customerModel.saveDataInModel({ phone: value });
            break;
        case 'payment':
            customerModel.saveDataInModel({ payment: value });
            break;
    }
});

events.emit('basket:changed');

async function loadCatalog(): Promise<void> {
    const { items } = await productService.getProducts();
    productModel.saveArrProducts(items);
}

loadCatalog().catch((error) => {
    console.error('Не удалось загрузить каталог товаров', error);
});



