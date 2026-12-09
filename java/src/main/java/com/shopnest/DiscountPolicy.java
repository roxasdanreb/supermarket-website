// ShopNest checkout discount contract.
package com.shopnest;

import java.math.BigDecimal;

public interface DiscountPolicy {
    BigDecimal apply(BigDecimal subtotal);
}
