// ShopNest Java checkout API.
package com.shopnest;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

public final class CheckoutServer {
    private static final int MAX_REQUEST_BYTES = 16_384;
    private final ProductCatalog catalog;
    private final CheckoutService checkoutService = new CheckoutService();

    private CheckoutServer(ProductCatalog catalog) {
        this.catalog = catalog;
    }

    public static void main(String[] args) throws IOException {
        int port = Integer.parseInt(System.getenv().getOrDefault("SHOPNEST_API_PORT", "8081"));
        if (port < 1 || port > 65_535) throw new IllegalArgumentException("SHOPNEST_API_PORT must be 1-65535.");
        var catalogPath = args.length > 0 ? java.nio.file.Path.of(args[0]) : java.nio.file.Path.of("src/products.json");
        ProductCatalog catalog = ProductCatalog.load(catalogPath);
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", port), 0);
        CheckoutServer api = new CheckoutServer(catalog);
        server.createContext("/api/health", api::handleHealth);
        server.createContext("/api/orders/quote", api::handleQuote);
        server.setExecutor(java.util.concurrent.Executors.newFixedThreadPool(4));
        server.start();
        System.out.println("ShopNest Java API ready on http://127.0.0.1:" + port
                + " (" + catalog.size() + " products)");
    }

    private void handleHealth(HttpExchange exchange) throws IOException {
        if (!exchange.getRequestURI().getPath().equals("/api/health")) {
            sendError(exchange, 404, "Endpoint not found.");
            return;
        }
        if (!exchange.getRequestMethod().equals("GET")) {
            sendError(exchange, 405, "Use GET for this endpoint.");
            return;
        }
        sendJson(exchange, 200, "{\"status\":\"ok\"}");
    }

    private void handleQuote(HttpExchange exchange) throws IOException {
        if (!exchange.getRequestURI().getPath().equals("/api/orders/quote")) {
            sendError(exchange, 404, "Endpoint not found.");
            return;
        }
        if (!exchange.getRequestMethod().equals("POST")) {
            sendError(exchange, 405, "Use POST for this endpoint.");
            return;
        }
        String contentType = exchange.getRequestHeaders().getFirst("Content-Type");
        if (contentType == null || !contentType.toLowerCase().startsWith("application/x-www-form-urlencoded")) {
            sendError(exchange, 415, "Checkout data must be form encoded.");
            return;
        }

        try {
            byte[] body = exchange.getRequestBody().readNBytes(MAX_REQUEST_BYTES + 1);
            if (body.length > MAX_REQUEST_BYTES) throw new IllegalArgumentException("Checkout request is too large.");
            Map<String, String> form = parseForm(new String(body, StandardCharsets.UTF_8));
            Customer customer = new Customer(form.get("name"), form.get("phone"), form.get("address"));
            List<OrderLine> items = parseItems(form.get("items"));
            Order order = checkoutService.createOrder(customer, items);
            sendJson(exchange, 200, orderJson(order));
        } catch (IllegalArgumentException error) {
            sendError(exchange, 400, error.getMessage());
        } catch (IOException error) {
            System.err.println("Unable to process ShopNest checkout request: " + error.getMessage());
            sendError(exchange, 400, "Checkout request could not be read.");
        } catch (RuntimeException error) {
            System.err.println("ShopNest checkout failed: " + error.getMessage());
            sendError(exchange, 500, "Checkout could not be processed.");
        }
    }

    private List<OrderLine> parseItems(String value) {
        if (value == null || value.isBlank()) throw new IllegalArgumentException("Add at least one item to the cart.");
        String[] entries = value.split(",", -1);
        if (entries.length > StoreSettings.MAX_ORDER_LINES) {
            throw new IllegalArgumentException("The order contains too many different products.");
        }
        List<OrderLine> items = new ArrayList<>(entries.length);
        Set<Integer> productIds = new HashSet<>();
        for (String entry : entries) {
            String[] parts = entry.split(":", -1);
            if (parts.length != 2 || !parts[0].matches("\\d+") || !parts[1].matches("\\d+")) {
                throw new IllegalArgumentException("Cart items have an invalid format.");
            }
            int id;
            int quantity;
            try {
                id = Integer.parseInt(parts[0]);
                quantity = Integer.parseInt(parts[1]);
            } catch (NumberFormatException error) {
                throw new IllegalArgumentException("Cart items have an invalid ID or quantity.");
            }
            if (!productIds.add(id)) throw new IllegalArgumentException("An order cannot contain duplicate product lines.");
            Product product = catalog.findById(id);
            if (product == null) throw new IllegalArgumentException("A cart item is no longer available.");
            items.add(new OrderLine(product, quantity));
        }
        return items;
    }

    private static Map<String, String> parseForm(String body) {
        Map<String, String> values = new LinkedHashMap<>();
        for (String pair : body.split("&", -1)) {
            if (pair.isEmpty()) continue;
            int separator = pair.indexOf('=');
            String key = decode(separator < 0 ? pair : pair.substring(0, separator));
            String value = decode(separator < 0 ? "" : pair.substring(separator + 1));
            if (values.putIfAbsent(key, value) != null) {
                throw new IllegalArgumentException("Request contains duplicate fields.");
            }
        }
        return values;
    }

    private static String decode(String value) {
        try {
            return URLDecoder.decode(value, StandardCharsets.UTF_8);
        } catch (IllegalArgumentException error) {
            throw new IllegalArgumentException("Request contains invalid form encoding.");
        }
    }

    private static String orderJson(Order order) {
        StringBuilder json = new StringBuilder("{\"id\":")
                .append(quote(order.getId()))
                .append(",\"createdAt\":").append(quote(order.getCreatedAt().toString()))
                .append(",\"status\":\"received\",\"total\":").append(order.getTotal().toPlainString())
                .append(",\"customer\":{\"name\":").append(quote(order.getCustomer().getName()))
                .append(",\"phone\":").append(quote(order.getCustomer().getPhone()))
                .append(",\"address\":").append(quote(order.getCustomer().getAddress()))
                .append("},\"paymentMethod\":\"cash_on_delivery\",\"items\":[");
        for (int i = 0; i < order.getItems().size(); i++) {
            OrderLine line = order.getItems().get(i);
            Product product = line.getProduct();
            if (i > 0) json.append(',');
            json.append("{\"id\":").append(product.getId())
                    .append(",\"name\":").append(quote(product.getName()))
                    .append(",\"category\":").append(quote(product.getCategory()))
                    .append(",\"price\":").append(product.getPrice().toPlainString())
                    .append(",\"image\":").append(quote(product.getImage()))
                    .append(",\"qty\":").append(line.getQuantity()).append('}');
        }
        return json.append("]}").toString();
    }

    private static String quote(String value) {
        StringBuilder result = new StringBuilder("\"");
        for (int i = 0; i < value.length(); i++) {
            char character = value.charAt(i);
            switch (character) {
                case '"' -> result.append("\\\"");
                case '\\' -> result.append("\\\\");
                case '\b' -> result.append("\\b");
                case '\f' -> result.append("\\f");
                case '\n' -> result.append("\\n");
                case '\r' -> result.append("\\r");
                case '\t' -> result.append("\\t");
                default -> {
                    if (character < 0x20) result.append(String.format("\\u%04x", (int) character));
                    else result.append(character);
                }
            }
        }
        return result.append('"').toString();
    }

    private static void sendError(HttpExchange exchange, int status, String message) throws IOException {
        sendJson(exchange, status, "{\"error\":" + quote(message == null ? "Checkout failed." : message) + "}");
    }

    private static void sendJson(HttpExchange exchange, int status, String json) throws IOException {
        byte[] response = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        exchange.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
        exchange.getResponseHeaders().set("Cache-Control", "no-store");
        exchange.sendResponseHeaders(status, response.length);
        try (var stream = exchange.getResponseBody()) {
            stream.write(response);
        }
    }
}
