// ShopNest immutable order quote.
package com.shopnest;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

public final class Order {
    private final String id;
    private final Instant createdAt;
    private final Customer customer;
    private final List<OrderLine> items;
    private final String paymentMethod;
    private final BigDecimal total;

    public Order(Customer customer, List<OrderLine> items, BigDecimal total) {
        this(StoreSettings.nextOrderId(), Instant.now(), customer, items, "cash_on_delivery", total);
    }

    public Order(String id, Instant createdAt, Customer customer, List<OrderLine> items,
                 String paymentMethod, BigDecimal total) {
        String cleanedId = id == null ? "" : id.trim();
        if (cleanedId.isEmpty()) throw new IllegalArgumentException("Order ID is required.");
        if (createdAt == null) throw new IllegalArgumentException("Order date is required.");
        if (customer == null) throw new IllegalArgumentException("Customer is required.");
        if (items == null) throw new IllegalArgumentException("Order items are required.");
        if (items.isEmpty()) throw new IllegalArgumentException("Add at least one item to the cart.");
        if (items.size() > StoreSettings.MAX_ORDER_LINES) {
            throw new IllegalArgumentException("The order contains too many different products.");
        }
        String cleanedPaymentMethod = paymentMethod == null ? "" : paymentMethod.trim();
        if (cleanedPaymentMethod.isEmpty()) throw new IllegalArgumentException("Payment method is required.");
        if (total == null) throw new IllegalArgumentException("Order total is required.");
        if (total.signum() < 0) throw new IllegalArgumentException("Order total cannot be negative.");

        Set<Integer> productIds = new HashSet<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderLine item : items) {
            if (item == null) throw new IllegalArgumentException("An order cannot contain a null item.");
            if (!productIds.add(item.getProduct().getId())) {
                throw new IllegalArgumentException("An order cannot contain duplicate product lines.");
            }
            subtotal = subtotal.add(item.getSubtotal());
        }
        if (total.compareTo(subtotal) != 0) {
            throw new IllegalArgumentException("Order total must match the item subtotal.");
        }

        this.id = cleanedId;
        this.createdAt = Objects.requireNonNull(createdAt, "Order date is required.");
        this.customer = Objects.requireNonNull(customer, "Customer is required.");
        this.items = List.copyOf(items);
        this.paymentMethod = cleanedPaymentMethod;
        this.total = total;
    }

    public String getId() { return id; }
    public Instant getCreatedAt() { return createdAt; }
    public Customer getCustomer() { return customer; }
    public List<OrderLine> getItems() { return items; }
    public String getPaymentMethod() { return paymentMethod; }
    public BigDecimal getTotal() { return total; }
}
