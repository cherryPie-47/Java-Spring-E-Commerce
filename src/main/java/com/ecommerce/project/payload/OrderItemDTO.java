package com.ecommerce.project.payload;

import com.ecommerce.project.model.OrderItem;
import org.aspectj.weaver.ast.Or;

import java.util.List;

public class OrderItemDTO {
    private Long orderItemId;
    private Long productId;
    private String productName;
    private String description;
    private int quantity;
    private double discount;
    private double orderedPrice;

    public OrderItemDTO() {
    }

    public OrderItemDTO(Long orderItemId, Long productId, String productName, String description, int quantity, double discount, double orderedPrice) {
        this.orderItemId = orderItemId;
        this.productId = productId;
        this.productName = productName;
        this.description = description;
        this.quantity = quantity;
        this.discount = discount;
        this.orderedPrice = orderedPrice;
    }

    public Long getOrderItemId() {
        return orderItemId;
    }

    public void setOrderItemId(Long orderItemId) {
        this.orderItemId = orderItemId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getOrderedPrice() {
        return orderedPrice;
    }

    public void setOrderedPrice(double orderedPrice) {
        this.orderedPrice = orderedPrice;
    }

    public static OrderItemDTO fromEntity(OrderItem orderItem) {
        OrderItemDTO orderItemDTO = new OrderItemDTO();

        orderItemDTO.setOrderItemId(orderItem.getOrderItemId());
        orderItemDTO.setProductId(orderItem.getProductId());
        orderItemDTO.setProductName(orderItem.getProductName());
        orderItemDTO.setDescription(orderItem.getDescription());
        orderItemDTO.setQuantity(orderItem.getQuantity());
        orderItemDTO.setDiscount(orderItem.getDiscount());
        orderItemDTO.setOrderedPrice(orderItem.getOrderedPrice());

        return orderItemDTO;
    }
}
