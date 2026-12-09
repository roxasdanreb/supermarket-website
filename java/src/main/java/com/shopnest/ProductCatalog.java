// ShopNest catalog loaded from the shared product JSON.
package com.shopnest;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class ProductCatalog {
    private static final Pattern PRODUCT = Pattern.compile(
            "\\{\\s*\"id\"\\s*:\\s*(\\d+)\\s*,\\s*\"name\"\\s*:\\s*(\"(?:\\\\.|[^\"\\\\])*\")"
                    + "\\s*,\\s*(?:\"description\"\\s*:\\s*(\"(?:\\\\.|[^\"\\\\])*\")\\s*,\\s*)?"
                    + "\"category\"\\s*:\\s*(\"(?:\\\\.|[^\"\\\\])*\")\\s*,\\s*\"price\"\\s*:\\s*(\\d+(?:\\.\\d+)?)"
                    + "\\s*,\\s*\"image\"\\s*:\\s*(\"(?:\\\\.|[^\"\\\\])*\")\\s*\\}");
    private final Map<Integer, Product> products;

    private ProductCatalog(Map<Integer, Product> products) {
        this.products = Map.copyOf(products);
    }

    public static ProductCatalog load(Path path) throws IOException {
        String json = Files.readString(path, StandardCharsets.UTF_8);
        Matcher matcher = PRODUCT.matcher(json);
        Map<Integer, Product> products = new HashMap<>();
        int entries = 0;
        while (matcher.find()) {
            entries++;
            int id = Integer.parseInt(matcher.group(1));
            String name = decodeJsonString(matcher.group(2));
            String description = matcher.group(3) == null ? "" : decodeJsonString(matcher.group(3));
            String category = decodeJsonString(matcher.group(4));
            BigDecimal price = new BigDecimal(matcher.group(5));
            String image = decodeJsonString(matcher.group(6));
            Product product = isFreshCategory(category)
                    ? new FreshProduct(id, name, category, description, price, image)
                    : new PackagedProduct(id, name, category, description, price, image);
            if (products.putIfAbsent(id, product) != null) {
                throw new IOException("Duplicate product ID in catalog: " + id);
            }
        }
        if (entries == 0) throw new IOException("No products found in catalog: " + path);
        return new ProductCatalog(products);
    }

    public Product findById(int id) {
        return products.get(id);
    }

    public List<Product> allProducts() {
        return products.values().stream()
                .sorted(java.util.Comparator.comparingInt(Product::getId))
                .toList();
    }

    public int size() {
        return products.size();
    }

    private static boolean isFreshCategory(String category) {
        return category.equals("Fruits") || category.equals("Vegetables") || category.equals("Meats");
    }

    private static String decodeJsonString(String quoted) throws IOException {
        StringBuilder result = new StringBuilder(quoted.length() - 2);
        for (int i = 1; i < quoted.length() - 1; i++) {
            char current = quoted.charAt(i);
            if (current != '\\') {
                result.append(current);
                continue;
            }
            if (++i >= quoted.length() - 1) throw new IOException("Invalid escape in product catalog.");
            char escaped = quoted.charAt(i);
            switch (escaped) {
                case '"', '\\', '/' -> result.append(escaped);
                case 'b' -> result.append('\b');
                case 'f' -> result.append('\f');
                case 'n' -> result.append('\n');
                case 'r' -> result.append('\r');
                case 't' -> result.append('\t');
                case 'u' -> {
                    if (i + 4 >= quoted.length()) throw new IOException("Invalid Unicode escape in product catalog.");
                    try {
                        result.append((char) Integer.parseInt(quoted.substring(i + 1, i + 5), 16));
                    } catch (NumberFormatException error) {
                        throw new IOException("Invalid Unicode escape in product catalog.", error);
                    }
                    i += 4;
                }
                default -> throw new IOException("Invalid escape in product catalog.");
            }
        }
        return result.toString();
    }
}
