import { FormView } from './FormView';
import { ensureElement } from '../../../utils/utils';
import type { IEvents } from '../../base/Events';
import type { ContactsFormData } from '../../../types';


export class ContactsView extends FormView<ContactsFormData> {
    private emailInput: HTMLInputElement;
    private phoneInput: HTMLInputElement;
    constructor(container: HTMLElement, events: IEvents) {
        super(container, events, 'contacts:submit')
        this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', this.formElement);
        this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', this.formElement);

        this.emailInput.addEventListener('input', () => {
            this.events.emit('buyer:change', {
                field: 'email',
                value: this.emailInput.value.trim()
            });
        });

        this.phoneInput.addEventListener('input', () => {
            this.events.emit('buyer:change', {
                field: 'phone',
                value: this.phoneInput.value.trim()
            });
        });
    }

    set email(value: string) {
        this.emailInput.value = value;
    }

    set phone(value: string) {
        this.phoneInput.value = value;
    }
}