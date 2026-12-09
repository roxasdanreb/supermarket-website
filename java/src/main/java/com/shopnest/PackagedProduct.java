// ShopNest packaged grocery product.
package com.shopnest;

import java.math.BigDecimal;

public final class PackagedProduct extends Product {
    public PackagedProduct(int id, String name, String category, BigDecimal price) {
        super(id, name, category, price);
    }

    public PackagedProduct(int id, String name, String category, String description,
                           BigDecimal price, String image) {
        super(id, name, category, description, price, image);
    }

    @Override
    public String getFulfillmentType() {
        return "packaged";
    }
}
