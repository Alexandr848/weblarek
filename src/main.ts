import './scss/styles.scss';
import { ProductCatalog } from './components/productCatalog';
import { ProductService } from './components/productService';
import {Api} from './components/base/Api'
import { API_URL } from './utils/constants';
import { EventEmitter } from './components/base/Events';
import { Header } from './components/view/header';
import { Gallery } from './components/view/gallery';
import { ProductCardCatalog } from './components/view/cards/productCardCatalog';
import { cloneTemplate, ensureElement } from './utils/utils';
import { ProductCardPreview } from './components/view/cards/productCardPreview';
import { ModalView } from './components/view/modalView';
import type { IBuyer, IProduct } from './types';
import { Basket } from './components/basket';
import { BasketView } from './components/view/modals/basketView';
import { ProductCardBasket } from './components/view/cards/productCardBasket';
import { OrderView } from './components/view/forms/orderView';
import { ContactsView } from './components/view/forms/contactsView';
import type { OrderRequest } from './types';
import { SuccessView } from './components/view/modals/successView';

const api = new Api(API_URL);
const productService = new ProductService(api);
const events = new EventEmitter();
const productModel = new ProductCatalog(events);
const basketModel = new Basket(events);

const header = new Header(events, ensureElement('.header'));
header.render({ counter: basketModel.getColProducts() });

const gallery = new Gallery(ensureElement('.gallery'));
const modal = new ModalView(ensureElement('#modal-container'), events);
let activeModal: 'success' | 'order' | 'contacts' | 'basket' | 'preview' | null = null;
let contactsView: ContactsView | null = null;
const checkoutData: {
    order: Pick<IBuyer, 'payment' | 'address'> | null;
} = { order: null };

function renderBasketContent(): void {
    const products = basketModel.getProductsInBasket();

    const cards = products.map((product, index) => {
        const card = new ProductCardBasket(
            cloneTemplate<HTMLElement>('#card-basket'),
            events
        );
        return card.render({ ...product, index: index + 1 });
    });

    const basketView = new BasketView(
        cloneTemplate<HTMLElement>('#basket'),
        events
    );

    const content = basketView.render({
        items: cards,
        price: basketModel.getPriceProducts()
    });

    basketView.setDisabled(products.length === 0);
    modal.setContent(content);
}

events.on('order:open', () => {
    const orderView = new OrderView(
        cloneTemplate<HTMLElement>('#order'),
        events
    );

    activeModal = 'order';
    modal.setContent(orderView.render());
    modal.open();
})

events.on<Pick<IBuyer, 'payment' | 'address'>>('order:submit', (data) => {
    checkoutData.order = data;

    contactsView = new ContactsView(
        cloneTemplate<HTMLElement>('#contacts'),
        events
    );

    activeModal = 'contacts';
    modal.setContent(contactsView.render());
});

events.on<Pick<IBuyer, 'email' | 'phone'>>(
    'contacts:submit',
    async (contactData) => {
        const orderData = checkoutData.order;

        if (!orderData) {
            console.error('Нет данных первого шага оформления заказа');
            contactsView?.setErrors({
                email: 'Данные заказа потеряны. Начните оформление заново.'
            });
            return;
        }

        const request: OrderRequest = {
            ...orderData,
            ...contactData,
            total: basketModel.getPriceProducts(),
            items: basketModel.getProductsInBasket().map((product) => product.id)
        };

        try {
            const response = await productService.createOrder(request);
            const successView = new SuccessView(
                cloneTemplate<HTMLElement>('#success'),
                events
            );

            activeModal = 'success';
            modal.setContent(successView.render({ total: response.total }));
            basketModel.clearBasket();
            checkoutData.order = null;
            contactsView = null;
        } catch (error) {
            console.error('Не удалось отправить заказ', error);
            contactsView?.setErrors({
                email: 'Не удалось отправить заказ. Попробуйте ещё раз.'
            });
        }
    }
);

events.on('success:close', () => modal.close());


events.on<{ count: number }>('basket:changed', ({ count }) => {
    header.render({ counter: count });
    if (activeModal === 'basket') {
        renderBasketContent();
    }
});

events.on('basket:open', () => {
    activeModal = 'basket';
    renderBasketContent();
    modal.open();
});

events.on('modal:close', () => {
    activeModal = null;
});

events.on<{ id: string }>('basket:add', ({ id }) => {
    const product = productModel.getProductById(id);
    if (product) {
        basketModel.addProductInArrBasket(product);
    }
});

events.on<{ id: string }>('basket:remove', ({ id }) => {
    basketModel.delProductInArrBasket(id);
});

events.on<{ id: string }>('card:select', ({ id }) => {
    const product = productModel.getProductById(id);
    if (product) {
        productModel.saveProductForDetailed(product);
    }
});

events.on<{ product: IProduct }>('product:selected', ({ product }) => {
    const preview = new ProductCardPreview(
        cloneTemplate<HTMLElement>('#card-preview'),
        events
    );

    activeModal = 'preview';
    modal.setContent(preview.render(product));

     preview.setInBasket(
        basketModel.checkAvailabilityProductInBasket(product.id)
    );
    
    modal.open();
});

events.on<{ products: IProduct[] }>('catalog:changed', ({ products }) => {
    const cards = products.map((product) => {
        const card = new ProductCardCatalog(
            cloneTemplate<HTMLElement>('#card-catalog'),
            events
        );
        return card.render(product);
    });

    gallery.render({ catalog: cards });
});

async function loadCatalog(): Promise<void> {
    const { items } = await productService.getProducts();
    productModel.saveArrProducts(items);
}

loadCatalog().catch((error) => {
    console.error('Не удалось загрузить каталог товаров', error);
});



