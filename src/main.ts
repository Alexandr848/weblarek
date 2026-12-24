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
import type { IProduct } from './types';
import { Basket } from './components/basket';
import { BasketView } from './components/view/modals/basketView';
import { ProductCardBasket } from './components/view/cards/productCardBasket';

const api = new Api(API_URL);
const productService = new ProductService(api);
const events = new EventEmitter();
const productModel = new ProductCatalog(events);
const basketModel = new Basket(events);

const header = new Header(events, ensureElement('.header'));
header.render({ counter: basketModel.getColProducts() });

const gallery = new Gallery(ensureElement('.gallery'));
const modal = new ModalView(ensureElement('#modal-container'), events);
let activeModal: 'basket' | 'preview' | null = null;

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
        cloneTemplate<HTMLElement>('#basket')
    );

    const content = basketView.render({
        items: cards,
        price: basketModel.getPriceProducts()
    });

    basketView.setDisabled(products.length === 0);
    modal.setContent(content);
}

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



