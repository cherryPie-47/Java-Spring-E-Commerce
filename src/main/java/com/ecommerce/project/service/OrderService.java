package com.ecommerce.project.service;

import com.ecommerce.project.model.Order;
import com.ecommerce.project.payload.OrderDTO;
import com.ecommerce.project.payload.OrderRequestDTO;
import com.ecommerce.project.payload.OrderResponse;
import jakarta.transaction.Transactional;

import java.util.List;

public interface OrderService {
    @Transactional
    OrderDTO placeOrder(String paymentMethod, String email, OrderRequestDTO orderRequestDTO);

    OrderResponse getAllOrdersAdmin (Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    OrderResponse getAllOrdersSeller (Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    OrderDTO updateOrderAdmin(Long orderId, String newOrderStatus);
    OrderDTO updateOrderSeller(Long orderId, String newOrderStatus);

//    @Transactional
//    String deleteOrderItemFromMultipleOrders(List<Order> orders, Long productId);
}
