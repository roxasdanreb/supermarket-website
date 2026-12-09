// ShopNest checkout calculations and order creation.
package com.shopnest;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

public final class CheckoutService {
    public Order createOrder(Customer customer, List<OrderLine> items) {
        return createOrder(customer, items, new NoDiscountPolicy());
    }

    public Order createOrder(Customer customer, List<OrderLine> items, DiscountPolicy discountPolicy) {
        Objects.requireNonNull(customer, "Customer is required.");
        Objects.requireNonNull(items, "Order items are required.");
        Objects.requireNonNull(discountPolicy, "Discount policy is required.");
        if (items.isEmpty()) throw new IllegalArgumentException("Add at least one item to the cart.");
        if (items.size() > StoreSettings.MAX_ORDER_LINES) {
            throw new IllegalArgumentException("The order contains too many different products.");
        }
        Set<Integer> productIds = new HashSet<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderLine item : items) {
            if (item == null) throw new IllegalArgumentException("An order cannot contain a null item.");
            if (!productIds.add(item.getProduct().getId())) {
                throw new IllegalArgumentException("An order cannot contain duplicate product lines.");
            }
            subtotal = subtotal.add(item.getSubtotal());
        }
        BigDecimal total = Objects.requireNonNull(discountPolicy.apply(subtotal), "Discount policy returned no total.");
        if (total.signum() < 0 || total.compareTo(subtotal) > 0) {
            throw new IllegalArgumentException("Discount policy returned an invalid total.");
        }
        return new Order(customer, items, total);
    }
}
