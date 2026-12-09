// ShopNest validated checkout customer.
package com.shopnest;

public final class Customer {
    private final String name;
    private final String phone;
    private final String address;

    public Customer(String name, String address) {
        this(name, "", address);
    }

    public Customer(String name, String phone, String address) {
        this.name = requiredText(name, "Name", 100);
        this.phone = optionalText(phone, "Phone number", 30);
        this.address = requiredText(address, "Delivery address", 300);
    }

    private static String requiredText(String value, String label, int maxLength) {
        String cleaned = optionalText(value, label, maxLength);
        if (cleaned.isBlank()) throw new IllegalArgumentException(label + " is required.");
        return cleaned;
    }

    private static String optionalText(String value, String label, int maxLength) {
        String cleaned = value == null ? "" : value.trim();
        if (cleaned.length() > maxLength) {
            throw new IllegalArgumentException(label + " must be at most " + maxLength + " characters.");
        }
        return cleaned;
    }

    public String getName() { return name; }
    public String getPhone() { return phone; }
    public String getAddress() { return address; }
}
