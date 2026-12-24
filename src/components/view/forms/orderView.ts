import { FormView } from './formView';
import { ensureElement } from '../../../utils/utils';
import type { IEvents } from '../../base/Events';
import type { IBuyer } from '../../../types';

type OrderFormData = Pick<IBuyer, 'payment' | 'address'>;

export class OrderView extends FormView<OrderFormData> {

    private addressInput: HTMLInputElement;
    private payment: IBuyer['payment'] = null;

    constructor(container: HTMLElement, events: IEvents) {
        super(container, events, 'order:submit');

        this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', this.container);

         const cardButton = ensureElement<HTMLButtonElement>(
            'button[name="card"]',
            this.container
        );
        const cashButton = ensureElement<HTMLButtonElement>(
            'button[name="cash"]',
            this.container
        );

        const updatePaymentButtons = () => {
            cardButton.classList.toggle(
                'button_alt-active',
                this.payment === 'card'
            );
            cashButton.classList.toggle(
                'button_alt-active',
                this.payment === 'cash'
            );
        };

        cardButton.addEventListener('click', () => {
            this.payment = 'card';
            updatePaymentButtons();
            this.updateValidity();
        });

        cashButton.addEventListener('click', () => {
            this.payment = 'cash';
            updatePaymentButtons();
            this.updateValidity();
        });

        this.addressInput.addEventListener('input', () => {
            this.updateValidity();
        });
    }

    private updateValidity(): void {
        this.setValid(
            this.payment !== null && this.addressInput.value.trim() !== ''
        );
    }

    protected getFormData(): OrderFormData {
        return {
            payment: this.payment,
            address: this.addressInput.value.trim()
        };
    }
}