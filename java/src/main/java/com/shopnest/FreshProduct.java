// ShopNest fresh grocery product.
package com.shopnest;

import java.math.BigDecimal;

public final class FreshProduct extends Product {
    public FreshProduct(int id, String name, String category, BigDecimal price) {
        super(id, name, category, price);
    }

    public FreshProduct(int id, String name, String category, String description,
                        BigDecimal price, String image) {
        super(id, name, category, description, price, image);
    }

    @Override
    public String getFulfillmentType() {
        return "fresh";
    }
}
