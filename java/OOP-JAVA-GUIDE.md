# ShopNest OOP Java Guide

This document explains how the ShopNest website applies the nine required Object-Oriented Programming concepts in Java and how the Java checkout service connects to the React/Vite website.

The Java implementation is located in:

```text
java/src/main/java/com/shopnest/
```

The Java test is located in:

```text
java/src/test/java/com/shopnest/CheckoutServiceTest.java
```

## 1. Designing Methods

Designing methods means creating focused methods that perform one clear responsibility and expose useful behavior through a simple interface.

### Main examples

#### `CheckoutService.createOrder`

File: `java/src/main/java/com/shopnest/CheckoutService.java`

`createOrder` validates the customer and order items, calculates the subtotal, applies a discount policy, and creates an order.

```java
public Order createOrder(Customer customer, List<OrderLine> items) {
    return createOrder(customer, items, new NoDiscountPolicy());
}
```

#### `Product.calculateSubtotal`

File: `java/src/main/java/com/shopnest/Product.java`

This method validates the quantity and calculates the price for a product line.

```java
public final BigDecimal calculateSubtotal(int quantity) {
    if (quantity < 1 || quantity > StoreSettings.MAX_QUANTITY) {
        throw new IllegalArgumentException("Invalid quantity.");
    }
    return price.multiply(BigDecimal.valueOf(quantity));
}
```

#### `OrderLine.getSubtotal`

File: `java/src/main/java/com/shopnest/OrderLine.java`

This method delegates subtotal calculation to the product instead of duplicating pricing logic.

```java
public BigDecimal getSubtotal() {
    return product.calculateSubtotal(quantity);
}
```

This keeps the pricing behavior organized and reusable.

## 2. Static Methods and Fields

Static members belong to the class rather than to one object. ShopNest uses them for shared store rules and order-number generation.

File: `java/src/main/java/com/shopnest/StoreSettings.java`

```java
public static final int MAX_QUANTITY = 99;
public static final int MAX_ORDER_LINES = 120;
private static final AtomicLong ORDER_SEQUENCE = new AtomicLong();
```

The static method `nextOrderId` generates a unique order ID for the running Java service:

```java
public static String nextOrderId() {
    return "SN-" + ... + ORDER_SEQUENCE.incrementAndGet();
}
```

The values are shared by `Product`, `OrderLine`, `CheckoutService`, and `Order`.

The Java HTTP server also uses a static constant for the maximum request size:

File: `java/src/main/java/com/shopnest/CheckoutServer.java`

```java
private static final int MAX_REQUEST_BYTES = 16_384;
```

## 3. Method Overloading

Method overloading means using the same method name with different parameter lists.

File: `java/src/main/java/com/shopnest/CheckoutService.java`

ShopNest provides two versions of `createOrder`:

```java
public Order createOrder(Customer customer, List<OrderLine> items)
```

and:

```java
public Order createOrder(
        Customer customer,
        List<OrderLine> items,
        DiscountPolicy discountPolicy
)
```

The first version uses the default `NoDiscountPolicy`. The second version allows another discount policy to be supplied.

There is also constructor overloading in these classes:

- `Customer` supports a name and address, or name, phone, and address.
- `Product` supports a basic constructor and a full constructor with description and image.
- `FreshProduct` and `PackagedProduct` provide both basic and full constructors.
- `Order` supports a generated order and a fully supplied order.

## 4. Constructors

Constructors initialize objects and enforce the rules required for valid objects.

### Product constructors

File: `java/src/main/java/com/shopnest/Product.java`

The constructor validates:

- Product ID must be positive.
- Product name must exist.
- Category must exist.
- Price cannot be negative.

### Customer constructors

File: `java/src/main/java/com/shopnest/Customer.java`

The constructor trims input and validates the name, phone number length, and delivery address.

```java
Customer customer = new Customer(
        "Ada",
        "555-0100",
        "1 Market Street"
);
```

### Order constructors

File: `java/src/main/java/com/shopnest/Order.java`

The short constructor automatically supplies:

- A generated order ID.
- The current timestamp.
- The default payment method `cash_on_delivery`.

The full constructor accepts all order properties explicitly.

## 5. Encapsulation

Encapsulation keeps object data private and exposes controlled access through methods.

The main domain classes use private final fields:

- `Product` stores ID, name, category, description, image, and price privately.
- `Customer` stores name, phone, and address privately.
- `OrderLine` stores product and quantity privately.
- `Order` stores ID, customer, items, payment method, and total privately.

Example from `Product`:

```java
private final int id;
private final String name;
private final BigDecimal price;
```

The values are read through getters such as:

```java
public final String getName() { return name; }
public final BigDecimal getPrice() { return price; }
```

The `Order` class also protects its item list with:

```java
this.items = List.copyOf(items);
```

This prevents callers from changing the original order list after the order is created.

## 6. Inheritance

Inheritance allows specialized classes to reuse behavior from a parent class.

File: `java/src/main/java/com/shopnest/Product.java`

`Product` contains shared product data and pricing behavior.

The specialized classes inherit from it:

```java
public final class FreshProduct extends Product
```

```java
public final class PackagedProduct extends Product
```

Fresh products represent fruits, vegetables, and meats. Packaged products represent drinks and breads or biscuits.

The shared product data does not need to be duplicated in each child class.

## 7. Abstract Classes

An abstract class provides shared implementation while requiring subclasses to provide specialized behavior.

File: `java/src/main/java/com/shopnest/Product.java`

```java
public abstract class Product implements PricedItem
```

`Product` implements common behavior such as:

- Product validation.
- Product identity.
- Product name and category.
- Price access.
- Subtotal calculation.

It also declares the abstract method:

```java
public abstract String getFulfillmentType();
```

Each subclass supplies its own result:

```java
// FreshProduct
return "fresh";
```

```java
// PackagedProduct
return "packaged";
```

The application never needs to instantiate `Product` directly.

## 8. Interfaces

An interface defines a contract that a class must follow.

### `PricedItem`

File: `java/src/main/java/com/shopnest/PricedItem.java`

```java
public interface PricedItem {
    BigDecimal calculateSubtotal(int quantity);
}
```

`Product` implements this interface.

### `DiscountPolicy`

File: `java/src/main/java/com/shopnest/DiscountPolicy.java`

```java
public interface DiscountPolicy {
    BigDecimal apply(BigDecimal subtotal);
}
```

`NoDiscountPolicy` implements the discount contract:

File: `java/src/main/java/com/shopnest/NoDiscountPolicy.java`

```java
public final class NoDiscountPolicy implements DiscountPolicy
```

Future discount classes can implement the same interface without changing `CheckoutService`.

## 9. Polymorphism

Polymorphism allows code to work with a parent type or interface while executing the correct subclass behavior at runtime.

### Product polymorphism

File: `java/src/main/java/com/shopnest/ProductCatalog.java`

The catalog stores products as the parent type `Product`, but creates different subclasses based on the category:

```java
Product product = isFreshCategory(category)
        ? new FreshProduct(...)
        : new PackagedProduct(...);
```

The checkout service can work with a `Product` reference while Java dispatches `getFulfillmentType` to either `FreshProduct` or `PackagedProduct`.

### Discount polymorphism

File: `java/src/main/java/com/shopnest/CheckoutService.java`

The checkout service accepts the interface type:

```java
public Order createOrder(
        Customer customer,
        List<OrderLine> items,
        DiscountPolicy discountPolicy
)
```

The service calls:

```java
discountPolicy.apply(subtotal)
```

The actual implementation can be `NoDiscountPolicy` or another future discount class.

## Website and Java Integration

The Java OOP classes are used by the website through the checkout API.

### Shared product catalog

The React frontend and Java backend use the same product data:

```text
src/products.json
```

React loads the catalog through:

```text
src/products.js
```

Java loads the same file through:

```text
java/src/main/java/com/shopnest/ProductCatalog.java
```

### Development startup

File: `scripts/dev.mjs`

The development script:

1. Finds all Java source files.
2. Compiles them with `javac`.
3. Starts `CheckoutServer` on port `8081`.
4. Starts the Vite website.

### Vite proxy

File: `vite.config.js`

The Vite development server proxies API requests:

```javascript
server: {
  proxy: {
    '/api': 'http://127.0.0.1:8081',
  },
},
```

This allows the browser to call `/api/orders/quote` while Vite forwards the request to Java.

### Browser checkout request

File: `src/ShopPage.jsx`

When the user places an order, React sends the customer details and cart items to:

```text
POST /api/orders/quote
```

The Java server then:

1. Validates the form data.
2. Finds products in `ProductCatalog`.
3. Creates `OrderLine` objects.
4. Calls `CheckoutService.createOrder`.
5. Calculates the total using `Product` and `DiscountPolicy` behavior.
6. Returns the order as JSON.

## Java Files and Responsibilities

| File | Responsibility |
|---|---|
| `CheckoutServer.java` | Java HTTP API and request handling |
| `CheckoutService.java` | Checkout validation, totals, and order creation |
| `ProductCatalog.java` | Loads and finds catalog products |
| `Product.java` | Abstract parent product class |
| `FreshProduct.java` | Fresh product subclass |
| `PackagedProduct.java` | Packaged product subclass |
| `PricedItem.java` | Pricing interface |
| `DiscountPolicy.java` | Discount interface |
| `NoDiscountPolicy.java` | Default no-discount implementation |
| `Customer.java` | Validated customer data |
| `OrderLine.java` | Product and quantity combination |
| `Order.java` | Immutable order object |
| `StoreSettings.java` | Shared limits and order ID generation |

## Testing and Verification

Run the Java OOP tests from the project root:

```powershell
npm.cmd run test:java
```

Expected result:

```text
Java checkout tests passed.
```

Build the complete frontend:

```powershell
npm.cmd run build
```

Start the website and Java checkout API together:

```powershell
npm.cmd run dev
```

The Java API health endpoint is:

```text
http://127.0.0.1:8081/api/health
```

The checkout endpoint is:

```text
POST http://127.0.0.1:8081/api/orders/quote
```

When using the Vite website, the browser calls the proxied path:

```text
POST /api/orders/quote
```

## Current Verification Status

The project has been verified with:

- Java checkout tests passing.
- Java compilation completing successfully.
- Frontend production build completing successfully.
- Java API starting with the shared catalog.
- Website pages loading through Vite.
- Checkout requests passing through Vite to Java.
- Invalid quantities being rejected by Java validation.

The Java implementation is a demonstration checkout system. It does not process real payments, create real deliveries, or connect to a production database.

