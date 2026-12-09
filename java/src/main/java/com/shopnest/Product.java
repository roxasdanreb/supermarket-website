// ShopNest encapsulated abstract grocery product.
package com.shopnest;

import java.math.BigDecimal;
import java.util.Objects;

public abstract class Product implements PricedItem {
    private final int id;
    private final String name;
    private final String category;
    private final String description;
    private final String image;
    private final BigDecimal price;

    protected Product(int id, String name, String category, BigDecimal price) {
        this(id, name, category, "", price, "");
    }

    protected Product(int id, String name, String category, String description,
                      BigDecimal price, String image) {
        if (id <= 0) throw new IllegalArgumentException("Product ID must be positive.");
        if (name == null || name.isBlank()) throw new IllegalArgumentException("Product name is required.");
        if (category == null || category.isBlank()) throw new IllegalArgumentException("Product category is required.");
        if (price == null || price.signum() < 0) throw new IllegalArgumentException("Product price cannot be negative.");
        this.id = id;
        this.name = name;
        this.category = category;
        this.description = Objects.requireNonNullElse(description, "");
        this.price = price;
        this.image = Objects.requireNonNullElse(image, "");
    }

    public final int getId() { return id; }
    public final String getName() { return name; }
    public final String getCategory() { return category; }
    public final String getDescription() { return description; }
    public final String getImage() { return image; }
    public final BigDecimal getPrice() { return price; }

    @Override
    public final BigDecimal calculateSubtotal(int quantity) {
        if (quantity < 1 || quantity > StoreSettings.MAX_QUANTITY) {
            throw new IllegalArgumentException("Quantity must be between 1 and " + StoreSettings.MAX_QUANTITY + ".");
        }
        return price.multiply(BigDecimal.valueOf(quantity));
    }

    public abstract String getFulfillmentType();
}
