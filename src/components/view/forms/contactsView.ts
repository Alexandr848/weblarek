import { FormView } from './formView';
import { ensureElement } from '../../../utils/utils';
import type { IEvents } from '../../base/Events';
import type { IBuyer } from '../../../types';

type ContactFormData = Pick<IBuyer, 'email' | 'phone'>;

export class ContactsView extends FormView<ContactFormData> {
    private emailInput: HTMLInputElement;
    private phoneInput: HTMLInputElement;
    constructor(container: HTMLElement, events: IEvents) {
        super(container, events, 'contacts:submit')
        this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', this.formElement);
        this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', this.formElement);

        this.emailInput.addEventListener('input', () => this.updateValidity());
        this.phoneInput.addEventListener('input', () => this.updateValidity());
    }

    private updateValidity(): void {
    this.setValid(
        this.emailInput.value.trim() !== '' &&
        this.phoneInput.value.trim() !== ''
    );
}

    protected getFormData(): ContactFormData{
        return {
            email: this.emailInput.value.trim(),
            phone: this.phoneInput.value.trim()
        };
    }
}