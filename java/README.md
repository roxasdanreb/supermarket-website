# ShopNest Java checkout

The React/Vite storefront uses a small Java HTTP API for catalog-backed checkout quotes. The shared catalog is `src/products.json`; the browser still saves order history locally, and the demo does not process payments.

Run `npm run dev` from the project root to compile and start both the Java checkout API and Vite. The API is proxied through Vite at `/api`; a JDK (`java` and `javac`) is required. Run `npm run dev:ui` to start Vite without Java; the local admin demo works in this mode, but checkout does not. Admin sign-in, inventory, order summaries, and recovery codes are stored in this browser only and are not suitable for production. The Java API provides checkout health and quote endpoints only. Run `npm run test:java` to execute the Java domain tests. `npm run build` continues to build the static storefront.

The implementation follows the course sequence:

1. **Designing Methods** — `CheckoutService` validates items and computes order totals.
2. **Static Methods and Fields** — `StoreSettings` shares quantity limits and thread-safe order IDs.
3. **Method Overloading** — `CheckoutService.createOrder` supports default and supplied discount policies.
4. **Constructors** — `Product`, `Customer`, and `Order` provide validated and overloaded constructors.
5. **Encapsulation** — domain state is private and exposed through read-only accessors.
6. **Inheritance** — `FreshProduct` and `PackagedProduct` extend `Product`.
7. **Abstract Classes** — `Product` defines shared product behavior and abstract fulfillment behavior.
8. **Interfaces** — products implement `PricedItem`; discounts implement `DiscountPolicy`.
9. **Polymorphism** — checkout invokes product and discount behavior through their abstract/interface types.
