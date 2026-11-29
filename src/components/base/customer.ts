import { IBuyer, ValidationData } from '../../types';

export class Customer {
    private data: IBuyer = {
        payment: null,
        address: '',
        email: '',
        phone: ''
    }

    saveDataInModel(data: Partial<IBuyer>): void {
        this.data = {...this.data, ...data};
    }

    getDataCustomer(): IBuyer {
        return this.data;
    }

    clearDataCustomer(): void {
        this.data = {
            payment: 'card',
            address: '',
            email: '',
            phone: ''
        }
    }

    validationData(): ValidationData { 
      const errors: Partial<Record<keyof IBuyer, string>> = {};

      // Валидация payment
      if (!this.data.payment || this.data.payment === undefined) {
        errors.payment = 'Необходимо выбрать способ оплаты';
      }

      // Валидация address
      if (!this.data.address || this.data.address.trim() === '') {
        errors.address = 'Необходимо указать адрес доставки';
      }

      // Валидация phone
      if (!this.data.phone || this.data.phone.trim() === '') {
        errors.phone = 'Необходимо указать номер телефона';
      }

      // Валидация email
      if (!this.data.email || this.data.email.trim() === '') {
        errors.email = 'Необходимо указать email';
      }

      // Определяем общую валидность: true, если ошибок нет
      const isValid = Object.keys(errors).length === 0;

      return {
        isValid,
        errors
      };
    }
} 
