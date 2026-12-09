// ShopNest no-discount checkout policy.
package com.shopnest;

import java.math.BigDecimal;

public final class NoDiscountPolicy implements DiscountPolicy {
    @Override
    public BigDecimal apply(BigDecimal subtotal) {
        if (subtotal == null) throw new IllegalArgumentException("Subtotal is required.");
        if (subtotal.signum() < 0) throw new IllegalArgumentException("Subtotal cannot be negative.");
        return subtotal;
    }
}
