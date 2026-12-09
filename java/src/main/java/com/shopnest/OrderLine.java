// ShopNest validated order line.
package com.shopnest;

import java.math.BigDecimal;
import java.util.Objects;

public final class OrderLine {
    private final Product product;
    private final int quantity;

    public OrderLine(Product product, int quantity) {
        this.product = Objects.requireNonNull(product, "Product is required.");
        if (quantity < 1 || quantity > StoreSettings.MAX_QUANTITY) {
            throw new IllegalArgumentException("Quantity must be between 1 and " + StoreSettings.MAX_QUANTITY + ".");
        }
        this.quantity = quantity;
    }

    public Product getProduct() { return product; }
    public int getQuantity() { return quantity; }

    public BigDecimal getSubtotal() {
        return product.calculateSubtotal(quantity);
    }
}
