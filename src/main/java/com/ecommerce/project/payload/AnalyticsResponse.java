package com.ecommerce.project.payload;

public class AnalyticsResponse {
    private long productCount;
    private double totalRevenue;
    private long totalOrders;

    public AnalyticsResponse(long productCount, double totalRevenue, long totalOrders) {
        this.productCount = productCount;
        this.totalRevenue = totalRevenue;
        this.totalOrders = totalOrders;
    }

    public AnalyticsResponse() {
    }

    public long getProductCount() {
        return productCount;
    }

    public void setProductCount(long productCount) {
        this.productCount = productCount;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public long getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(long totalOrders) {
        this.totalOrders = totalOrders;
    }
}