# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

### Данные

#### Интерфейс товара
`IProduct` описывает товар:

`id: string` — уникальный идентификатор товара.
`title: string` — название товара.
`image: string` — путь к изображению товара.
`category: string` — категория товара.
`price: number | null` — цена товара; `null` означает, что товар бесценный.
`description: string` — описание товара.

#### Интерфейс покупателя
`IBuyer` описывает данные покупателя:

`payment: TPayment` — способ оплаты.
`address: string` — адрес доставки.
`email: string` — электронная почта.
`phone: string` — номер телефона.

#### Типы форм и валидации

`OrderFormData = Pick<IBuyer, 'payment' | 'address'>` — данные первого шага оформления заказа.
`ContactsFormData = Pick<IBuyer, 'email' | 'phone'>` — данные шага с контактами покупателя.
`BuyerChangeEvent` — событие изменения одного поля покупателя: `{ field: 'payment'; value: IBuyer['payment'] }` либо `{ field: 'address' | 'email' | 'phone'; value: string }`.
`ValidationData` — результат проверки данных покупателя: `isValid: boolean` и `errors: Partial<Record<keyof IBuyer, string>>`.

#### Типы запросов и ответов

`ProductResponse` — ответ каталога: `total: number` — общее количество товаров; `items: IProduct[]` — массив товаров.

`OrderRequest` — данные заказа: `payment: TPayment`, `email: string`, `phone: string`, `address: string`, `total: number`, `items: string[]` — идентификаторы товаров.

`OrderResponse` — ответ об оформлении заказа: `id: string` — идентификатор заказа; `total: number` — сумма заказа.

### Модели данных

#### Класс ProductCatalog
Назначение: хранит массив товаров и выбранный товар для подробного отображения.

Конструктор:
`constructor(events: IEvents)` — принимает общий брокер событий.

Поля:
`products: IProduct[]` — каталог товаров.
`selectedProduct: IProduct | null` — выбранный товар.
`events: IEvents` — брокер событий.

Методы:
`saveArrProducts(products: IProduct[]): void` — сохраняет каталог и отправляет `catalog:changed`.
`getArrProducts(): IProduct[]` — возвращает копию каталога.
`getProductById(id: string): IProduct | null` — ищет товар по идентификатору.
`saveProductForDetailed(product: IProduct): void` — сохраняет выбранный товар и отправляет `product:selected`.
`getProductForDetailed(): IProduct | null` — возвращает выбранный товар.

#### Класс Basket
Назначение: хранит товары, выбранные покупателем.

Конструктор:
`constructor(events: IEvents)` — принимает общий брокер событий.

Поля:
`selectedProducts: IProduct[]` — товары в корзине.
`events: IEvents` — брокер событий.

Методы:
`getProductsInBasket(): IProduct[]` — возвращает копию списка товаров.
`addProductInArrBasket(product: IProduct): void` — добавляет товар, если он доступен для покупки и ещё не находится в корзине; отправляет `basket:changed`.
`delProductInArrBasket(id: string): void` — удаляет товар по идентификатору и отправляет `basket:changed`, если товар был в корзине.
`clearBasket(): void` — очищает корзину и всегда отправляет `basket:changed`, включая случай, когда она уже пуста.
`getPriceProducts(): number` — возвращает общую стоимость товаров.
`getColProducts(): number` — возвращает количество товаров.
`checkAvailabilityProductInBasket(productId: string): boolean` — проверяет наличие товара по идентификатору.
`private emitChanged(): void` — отправляет событие `basket:changed`.

#### Класс Customer
Назначение: хранит и валидирует данные покупателя.

Конструктор:
`constructor(events: IEvents)` — принимает общий брокер событий.

Поля:
`data: IBuyer` — данные покупателя.
`events: IEvents` — брокер событий.

Методы:
`saveDataInModel(data: Partial<IBuyer>): void` — обновляет переданные поля, сохраняя значения остальных полей, и отправляет `buyer:changed`.
`getDataCustomer(): IBuyer` — возвращает данные покупателя.
`clearDataCustomer(): void` — сбрасывает данные и отправляет `buyer:changed`.
`validationData(): ValidationData` — проверяет заполненность полей и возвращает общую валидность и сообщения об ошибках для каждого незаполненного поля.

### Слой коммуникации

#### Класс ProductService
Назначение: взаимодействует с сервером для получения каталога и отправки заказа.

Поля:
`api: IApi` — клиент API.

Конструктор:
`constructor(api: IApi)` — принимает клиент API.

Методы:
`getProducts(): Promise<ProductResponse>` — отправляет GET-запрос на `/product/` и возвращает список товаров.
`createOrder(orderData: OrderRequest): Promise<OrderResponse>` — отправляет POST-запрос на `/order` с данными заказа и возвращает ответ сервера.

### Слой View

#### События моделей

| Событие | Когда отправляется | Данные, которые получает обработчик |
| --- | --- | --- |
| `catalog:changed` | `ProductCatalog` сохранила массив товаров через `saveArrProducts()` | Payload отсутствует. Presenter получает товары через `getArrProducts()`. |
| `product:selected` | `ProductCatalog` сохранила выбранный товар через `saveProductForDetailed()` | Payload отсутствует. Presenter получает товар через `getProductForDetailed()` и проверяет результат на `null`. |
| `basket:changed` | `Basket` добавила, удалила или очистила товары. `clearBasket()` отправляет событие и для уже пустой корзины, что позволяет модели инициировать начальную отрисовку | Payload отсутствует. Presenter получает актуальные данные через методы `Basket`. |
| `buyer:changed` | `Customer` сохранила или очистила данные покупателя | Payload отсутствует. Presenter получает данные через `getDataCustomer()` и ошибки через `validationData()`. |

#### События представлений

| Событие | Действие | Данные, которые получает обработчик |
| --- | --- | --- |
| `basket:clicked` | Пользователь нажал кнопку корзины в `Header` | Payload отсутствует. |
| `card:select` | Пользователь выбрал карточку каталога | `{ product: IProduct }` — выбранный товар. |
| `preview:buttonClicked` | Пользователь нажал кнопку корзины в превью товара | Payload отсутствует. Presenter получает выбранный товар через `getProductForDetailed()` и решает, добавить его или удалить. |
| `basket:remove` | Пользователь удалил товар кнопкой в карточке корзины | `{ product: IProduct }` — удаляемый товар. |
| `order:clicked` | Пользователь нажал кнопку оформления в корзине | Payload отсутствует. |
| `buyer:change` | Пользователь изменил адрес, оплату, email или телефон | `BuyerChangeEvent`: имя изменённого поля и его значение. |
| `order:submit` | Пользователь отправил первую форму | Payload отсутствует; данные уже сохранены в `Customer`. |
| `contacts:submit` | Пользователь отправил форму контактов | Payload отсутствует; данные для заказа Presenter получает из `Customer` и `Basket`. |
| `success:close-clicked` | Пользователь нажал кнопку закрытия окна успешного заказа | Payload отсутствует. |

#### Класс Header
Назначение: отображает количество товаров и кнопку открытия корзины.

Конструктор:
`constructor(events: IEvents, container: HTMLElement)` — принимает брокер событий и корневой элемент шапки.

Поля:
`basketButton: HTMLButtonElement` — кнопка корзины.
`counterElement: HTMLElement` — счётчик товаров.
`events: IEvents` — брокер событий.

Сеттеры:
`counter: number` — устанавливает отображаемое количество товаров.

Событие: `basket:clicked`.

#### Класс Gallery
Назначение: отображает карточки каталога товаров.

Конструктор:
`constructor(container: HTMLElement)` — принимает корневой элемент галереи.

Сеттеры:
`catalog: HTMLElement[]` — заменяет содержимое галереи переданными карточками.

#### Базовый класс ProductCard
Назначение: общая разметка карточки и отображение названия и цены.

Конструктор:
`constructor(container: HTMLElement)` — принимает корневой элемент карточки.

Поля:
`titleElement: HTMLElement` — элемент названия.
`priceElement: HTMLElement` — элемент цены.

Сеттеры:
`title: string` — устанавливает название.
`price: number | null` — устанавливает цену; для `null` отображается «Бесценно».

#### Класс ProductCardCatalog
Назначение: отображает карточку товара в каталоге. Наследуется от `ProductCard`.

Конструктор:
`constructor(container: HTMLElement, onSelect: () => void)` — принимает разметку карточки и callback выбора товара.

Поля:
`categoryElement: HTMLElement` — категория товара.
`imageElement: HTMLImageElement` — изображение товара.

Сеттеры:
`title: string`, `price: number | null` — унаследованы от `ProductCard`.
`category: CategoryKey` — устанавливает категорию и соответствующий CSS-класс.
`image: string` — устанавливает изображение товара.

По клику вызывается `onSelect: () => void`; Presenter передаёт callback, отправляющий `card:select` с объектом `{ product: IProduct }`.

#### Класс ProductCardBasket
Назначение: отображает товар в корзине. Наследуется от `ProductCard`.

Конструктор:
`constructor(container: HTMLElement, onRemove: () => void)` — принимает разметку карточки и callback удаления товара.

Поля:
`indexElement: HTMLElement` — порядковый номер товара.
`deleteButtonElement: HTMLButtonElement` — кнопка удаления.

Сеттеры:
`title: string`, `price: number | null` — унаследованы от `ProductCard`.
`index: number` — устанавливает порядковый номер.

По клику на удаление вызывается `onRemove: () => void`; Presenter передаёт callback, отправляющий `basket:remove` с объектом `{ product: IProduct }`.

#### Класс ModalView
Назначение: управляет отображением модального окна и его содержимым.

Конструктор:
`constructor(container: HTMLElement)` — принимает корневой элемент модального окна.

Поля:
`contentElement: HTMLElement` — контейнер содержимого.
`closeButtonElement: HTMLButtonElement` — кнопка закрытия.

Сеттер:
`content: HTMLElement` — устанавливает содержимое; используется через `render({ content })`.

Методы:
`open(): void` — открывает окно.
`close(): void` — закрывает окно и очищает содержимое.

Клик по фону закрывает окно; клик по содержимому — нет.
События не отправляет.

#### Класс BasketView
Назначение: отображает список товаров, сумму корзины и доступность кнопки оформления.

Конструктор:
`constructor(container: HTMLElement, events: IEvents)` — принимает разметку корзины и брокер событий.

Поля:
`listElement: HTMLElement` — список товаров.
`priceElement: HTMLElement` — общая стоимость.
`orderButton: HTMLButtonElement` — кнопка оформления.
`events: IEvents` — брокер событий.

Сеттеры:
`items: HTMLElement[]` — устанавливает карточки товаров.
`price: number` — устанавливает сумму.
`disabled: boolean` — включает или отключает кнопку оформления.

Событие: `order:clicked`.

#### Класс OrderView
Назначение: форма выбора оплаты и ввода адреса. Наследуется от `FormView<OrderFormData>`.

Конструктор:
`constructor(container: HTMLElement, events: IEvents)` — принимает разметку формы и брокер событий.

Поля:
`addressInput: HTMLInputElement`, `cardButton: HTMLButtonElement`, `cashButton: HTMLButtonElement`.

Сеттеры:
`address: string` — устанавливает адрес.
`payment: IBuyer['payment']` — отображает выбранный способ оплаты.

События:
`buyer:change` с полем `address` или `payment`.
`order:submit` при отправке формы; payload отсутствует.

#### Класс ContactsView
Назначение: форма ввода email и телефона. Наследуется от `FormView<ContactsFormData>`.

Конструктор:
`constructor(container: HTMLElement, events: IEvents)` — принимает разметку формы и брокер событий.

Поля:
`emailInput: HTMLInputElement`, `phoneInput: HTMLInputElement`.

Сеттеры:
`email: string` — устанавливает email.
`phone: string` — устанавливает телефон.

События:
`buyer:change` с полем `email` или `phone`.
`contacts:submit` при отправке формы; payload отсутствует.

#### Класс SuccessView
Назначение: отображает сумму списания и кнопку закрытия.

Конструктор:
`constructor(container: HTMLElement, events: IEvents)` — принимает разметку окна успеха и брокер событий.

Поля:
`descriptionElement: HTMLElement`, `closeButton: HTMLButtonElement`.

Сеттеры:
`total: number` — устанавливает сумму списания.

При клике на кнопку закрытия отправляет `success:close-clicked` через переданный в конструктор `IEvents`.

#### Класс FormView
Назначение: базовый класс форм. Тип `FormViewData<T>` объединяет поля формы `T` с `valid` и `errors`.

Конструктор:
`constructor(container: HTMLElement, events: IEvents, submitEvent: string)` — принимает разметку, брокер событий и имя события отправки формы.

Поля:
`formElement: HTMLFormElement`, `submitButton: HTMLButtonElement`, `errorsElement: HTMLElement`.
`events: IEvents` — брокер событий.

Сеттеры:
`valid: boolean` — управляет доступностью кнопки отправки.
`errors: Partial<Record<keyof T, string>>` — отображает сообщения об ошибках.

При отправке валидной формы класс отправляет заданное при создании событие без payload.

Наследование:
`OrderView extends FormView<OrderFormData>`
`ContactsView extends FormView<ContactsFormData>`

#### Класс ProductCardPreview
Назначение: отображает подробную информацию о товаре и кнопку переключения его состояния в корзине. Наследуется от `ProductCard`.

Конструктор:
`constructor(container: HTMLElement, events: IEvents)` — принимает разметку превью и брокер событий.

Поля:
`categoryElement: HTMLElement`, `descriptionElement: HTMLElement`, `imageElement: HTMLImageElement`, `buttonAddBasket: HTMLButtonElement`.
`events: IEvents` — используется для отправки `preview:buttonClicked`.

Сеттеры:
`title: string`, `price: number | null` — унаследованы от `ProductCard`.
`category: string`, `description: string`, `image: string`.
`buttonDisabled: boolean`, `buttonText: string` — доступность и текст кнопки задаёт Presenter.

Событие: `preview:buttonClicked` без payload. Presenter получает выбранный товар из `ProductCatalog` и по наличию товара в корзине решает, добавить его или удалить; для товара с `price === null` кнопка недоступна.

### Presenter (main.ts)
Презентер реализован в точке входа приложения, а не отдельным классом. Он создаёт общий `EventEmitter`, модели, сервис API и представления, подписывается на события, вызывает методы моделей и решает, какое представление показать или обновить. После регистрации обработчиков Presenter вызывает `basketModel.clearBasket()`, чтобы модель отправила `basket:changed` и инициировала начальную отрисовку корзины.

Основной поток событий:
View → событие действия → Presenter → модель или сервис → событие модели / результат запроса → Presenter → обновление View.