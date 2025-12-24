package com.ecommerce.project.controller;

import com.ecommerce.project.config.AppConstant;
import com.ecommerce.project.payload.OrderDTO;
import com.ecommerce.project.payload.OrderRequestDTO;
import com.ecommerce.project.payload.OrderResponse;
import com.ecommerce.project.payload.StripePaymentDTO;
import com.ecommerce.project.service.OrderService;
import com.ecommerce.project.service.StripeService;
import com.ecommerce.project.services.UserDetailsImpl;
import com.ecommerce.project.utils.AuthUtils;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orderService;
    private final AuthUtils authUtils;
    private final StripeService stripeService;

    public OrderController(OrderService orderService, AuthUtils authUtils, StripeService stripeService) {
        this.orderService = orderService;
        this.authUtils = authUtils;
        this.stripeService = stripeService;
    }

    // Place Order
    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Order product", description = "Order products currently on the cart")
    @PostMapping("users/order/payments/{paymentMethod}")
    public ResponseEntity<OrderDTO> orderProducts(@Parameter(description = "Payment method you wish to use (PAYPAL/E-WALLET/CARD/COD)") @PathVariable String paymentMethod,
                                                  @RequestBody OrderRequestDTO orderRequestDTO) {
        String email = authUtils.loggedInEmail();
        return new ResponseEntity<>(orderService.placeOrder(paymentMethod, email, orderRequestDTO), HttpStatus.CREATED);
    }

    // Create Stripe Secret
    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Create client secret", description = "Create client secret and payment intent")
    @PostMapping("users/order/stripe-client-secret")
    public ResponseEntity<String> createStripeClientSecret(@RequestBody StripePaymentDTO stripePaymentDTO) throws StripeException {
        PaymentIntent paymentIntent = stripeService.createPaymentIntent(stripePaymentDTO);
        return new ResponseEntity<>(paymentIntent.getClientSecret(), HttpStatus.CREATED);
    }

    // Get All Orders
    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Get all orders for admin", description = "Fetch all available orders for admin usage")
    @GetMapping("/admin/orders")
    public ResponseEntity<OrderResponse> getAllOrdersAdmin(
            @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_ORDERS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder
    ) {
        return new ResponseEntity<>(orderService.getAllOrdersAdmin(pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Get all orders for seller", description = "Fetch all available orders associated with the current seller")
    @GetMapping("/seller/orders")
    public ResponseEntity<OrderResponse> getAllOrdersSeller(
            @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_ORDERS_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder
    ) {
        return new ResponseEntity<>(orderService.getAllOrdersSeller(pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Update Order Status
    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Update order status", description = "Update order status")
    @PutMapping("/admin/orders/{orderId}/status")
    public ResponseEntity<OrderDTO> updateOrderStatusAdmin(@PathVariable Long orderId, @RequestBody OrderDTO orderDTO) {
        // We must add a way to verify user input (incoming order status)

        // Incoming orderDTO request contains only the new order status
        OrderDTO response = orderService.updateOrderAdmin(orderId, orderDTO.getOrderStatus());
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Tag(name = "Order APIs", description = "APIs for managing Order")
    @Operation(summary = "Update order status for seller usage", description = "Update order status for seller usage")
    @PutMapping("/seller/orders/{orderId}/status")
    public ResponseEntity<OrderDTO> updateOrderStatusSeller(@PathVariable Long orderId, @RequestBody OrderDTO orderDTO) {
        // We must add a way to verify user input (incoming order status)

        // Incoming orderDTO request contains only the new order status
        OrderDTO response = orderService.updateOrderSeller(orderId, orderDTO.getOrderStatus());
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
