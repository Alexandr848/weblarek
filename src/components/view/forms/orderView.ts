import { FormView } from './FormView';
import { ensureElement } from '../../../utils/utils';
import type { IEvents } from '../../base/Events';
import type { IBuyer, OrderFormData } from '../../../types';


export class OrderView extends FormView<OrderFormData> {
    private addressInput: HTMLInputElement;
    private cardButton: HTMLButtonElement;
    private cashButton: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container, events, 'order:submit');

        this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', this.container);
        this.cardButton = ensureElement<HTMLButtonElement>(
            'button[name="card"]',
            this.container
        );
        this.cashButton = ensureElement<HTMLButtonElement>(
            'button[name="cash"]',
            this.container
        );

        this.addressInput.addEventListener('input', () => {
            this.events.emit('buyer:change', {
                field: 'address',
                value: this.addressInput.value.trim()
            });
        });

        this.cardButton.addEventListener('click', () => {
            this.events.emit('buyer:change', {
                field: 'payment',
                value: 'card'
            });
        });

        this.cashButton.addEventListener('click', () => {
            this.events.emit('buyer:change', {
                field: 'payment',
                value: 'cash'
            });
        });
    }

    set address(value: string) {
        this.addressInput.value = value;
    }

    set payment(value: IBuyer['payment']) {
        this.cardButton.classList.toggle('button_alt-active', value === 'card');
        this.cashButton.classList.toggle('button_alt-active', value === 'cash');
    }
}