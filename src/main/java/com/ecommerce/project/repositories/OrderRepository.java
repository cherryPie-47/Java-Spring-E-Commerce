package com.ecommerce.project.repositories;

import com.ecommerce.project.model.Cart;
import com.ecommerce.project.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    // Return 0 if Order.totalAmount = null
    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o")
    double getTotalRevenue();

    @Query("SELECT o FROM Order o JOIN FETCH o.orderItems oi WHERE oi.productId =?1")
    List<Order> findOrdersByProductId(Long productId);
}
