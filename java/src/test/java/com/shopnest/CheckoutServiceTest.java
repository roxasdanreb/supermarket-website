// ShopNest checkout domain tests.
package com.shopnest;

import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.List;

public final class CheckoutServiceTest {
    public static void main(String[] args) throws Exception {
        ProductCatalog catalog = ProductCatalog.load(Path.of("src/products.json"));
        check(catalog.size() >= 100, "The complete shared catalog should load.");
        Product apple = catalog.findById(1);
        check(apple instanceof FreshProduct, "Fruit should use the fresh-product subtype.");
        check("fresh".equals(apple.getFulfillmentType()), "Subclass behavior should dispatch polymorphically.");
        check("35".equals(apple.calculateSubtotal(1).toPlainString()), "Single-item subtotal should be exact.");

        CheckoutService service = new CheckoutService();
        Customer customer = new Customer("  Ada  ", " 555-0100 ", " 1 Market Street ");
        Order order = service.createOrder(customer, List.of(new OrderLine(apple, 2)));
        check("70".equals(order.getTotal().toPlainString()), "Order total should use catalog pricing.");
        check(order.getCustomer().getName().equals("Ada"), "Customer fields should be trimmed.");
        check(order.getPaymentMethod().equals("cash_on_delivery"), "Overloaded order constructor should default payment.");

        expectFailure(() -> new OrderLine(apple, 0), "zero quantity");
        expectFailure(() -> new Customer(" ", "address"), "blank customer name");
        expectFailure(() -> service.createOrder(customer, List.of()), "empty cart");
        expectFailure(() -> service.createOrder(customer, List.of(
                new OrderLine(apple, 1), new OrderLine(apple, 2))), "duplicate cart line");
        expectFailure(() -> apple.calculateSubtotal(StoreSettings.MAX_QUANTITY + 1), "excess quantity");
        expectFailure(() -> service.createOrder(customer, Arrays.asList((OrderLine) null)), "null cart line");
        expectFailure(() -> new Order("bad", java.time.Instant.now(), customer,
                List.of(new OrderLine(apple, 1)), "cash_on_delivery", new BigDecimal("69")),
                "order total mismatch");
        expectFailure(() -> new NoDiscountPolicy().apply(null), "null discount subtotal");
        System.out.println("Java checkout tests passed.");
    }

    private static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    private static void expectFailure(Runnable action, String label) {
        try {
            action.run();
        } catch (IllegalArgumentException expected) {
            return;
        }
        throw new AssertionError("Expected validation failure: " + label);
    }
}
