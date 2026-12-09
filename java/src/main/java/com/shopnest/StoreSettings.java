// ShopNest shared store settings.
package com.shopnest;

import java.util.concurrent.atomic.AtomicLong;

public final class StoreSettings {
    public static final int MAX_QUANTITY = 99;
    public static final int MAX_ORDER_LINES = 120;
    private static final AtomicLong ORDER_SEQUENCE = new AtomicLong();

    private StoreSettings() {}

    public static String nextOrderId() {
        return "SN-" + Long.toString(System.currentTimeMillis(), 36).toUpperCase()
                + "-" + Long.toString(ORDER_SEQUENCE.incrementAndGet(), 36).toUpperCase();
    }
}
