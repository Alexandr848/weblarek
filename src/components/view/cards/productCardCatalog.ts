import type { IProduct } from '../../../types';
import { ensureElement } from '../../../utils/utils';
import { CDN_URL, categoryMap } from '../../../utils/constants';
import { ProductCard } from './ProductCard';

type CategoryKey = keyof typeof categoryMap;
type CatalogCardData = Pick<
    IProduct,
    'title' | 'price' | 'image' | 'category'
>;

export class ProductCardCatalog extends ProductCard<CatalogCardData> {
    private imageElement: HTMLImageElement;
    private categoryElement: HTMLElement;

    constructor(container: HTMLElement, onSelect: () => void) {
        super(container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);

         this.container.addEventListener('click', () => onSelect());
    }

    set image(value: string) {
        this.imageElement.src = `${CDN_URL}${value}`;
    }

    set category(value: CategoryKey) {
        this.categoryElement.textContent = value;

        for (const key in categoryMap) {
            this.categoryElement.classList.toggle(
                categoryMap[key as CategoryKey], 
                key === value);
        }
    }
}