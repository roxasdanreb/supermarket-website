// ShopNest priced-item contract.
package com.shopnest;

import java.math.BigDecimal;

public interface PricedItem {
    BigDecimal calculateSubtotal(int quantity);
}
