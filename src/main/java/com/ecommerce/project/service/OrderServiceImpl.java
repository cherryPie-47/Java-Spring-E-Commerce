package com.ecommerce.project.service;

import com.ecommerce.project.exceptions.APIException;
import com.ecommerce.project.exceptions.ResourceNotFoundException;
import com.ecommerce.project.model.*;
import com.ecommerce.project.payload.*;
import com.ecommerce.project.repositories.*;
import com.ecommerce.project.utils.AuthUtils;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrderServiceImpl implements OrderService{
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final PaymentRepository paymentRepository;
    private final CartRepository cartRepository;
    private final AddressRepository addressRepository;
    private final ProductRepository productRepository;
    private final CartService cartService;
    private final AuthUtils authUtils;

    public OrderServiceImpl(OrderRepository orderRepository,
                            OrderItemRepository orderItemRepository,
                            PaymentRepository paymentRepository, CartRepository cartRepository, AddressRepository addressRepository, ProductRepository productRepository, CartService cartService, AuthUtils authUtils) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.paymentRepository = paymentRepository;
        this.cartRepository = cartRepository;
        this.addressRepository = addressRepository;
        this.productRepository = productRepository;
        this.cartService = cartService;
        this.authUtils = authUtils;
    }

    @Transactional
    @Override
    public OrderDTO placeOrder(String paymentMethod, String email, OrderRequestDTO orderRequestDTO) {
        // Getting User Cart
        Optional<Cart> cartOptional = cartRepository.findCartByEmail(email);
        if (cartOptional.isEmpty()) {
            throw new ResourceNotFoundException("Cart", "email", email);
        }
        Cart cart = cartOptional.get();

        Long addressId = orderRequestDTO.getAddressId();
        String pgPaymentId = orderRequestDTO.getPgPaymentId();
        String pgStatus = orderRequestDTO.getPgStatus();
        String pgResponseMessage = orderRequestDTO.getPgResponseMessage();
        String pgName = orderRequestDTO.getPgName();

        Optional<Address> addressOptional = addressRepository.findByIdAndEmail(addressId, email);
        if(addressOptional.isEmpty()) {
            throw new ResourceNotFoundException("Address", "addressId", addressId);
        }
        Address address = addressOptional.get();

        // Create a new order with payment info
        Order order = new Order();
        order.setEmail(email);
        order.setOrderDate(LocalDate.now());
        order.setTotalAmount(cart.getTotalPrice());
        order.setOrderStatus("Accepted");
        order.setAddress(address);

        Payment payment = new Payment(paymentMethod, pgPaymentId, pgStatus, pgResponseMessage, pgName);
            // We have a helper method to ensure the link between Order and Payment
        order.setPayment(payment);

            // Because of persist cascade, we only need to save Payment
        Payment savedPayment = paymentRepository.save(payment);

        // Get items from the cart into the order items
        List<CartItem> cartItems = cart.getCartItems();
        if (cartItems.isEmpty()) {
            throw new APIException("Cart is empty");
        }
        List<OrderItem> orderItems = new ArrayList<>();
        for (CartItem cartItem : cartItems) {
            OrderItem orderItem = new OrderItem();
            Product product = cartItem.getProduct();
//            orderItem.setProduct(cartItem.getProduct()); // Instead of a direct relationship, we now snapshot the Product information and set it to OrderItem

            orderItem.setProductName(product.getProductName());
            orderItem.setDescription(product.getDescription());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setDiscount(cartItem.getDiscount());
            orderItem.setOrderedPrice(cartItem.getProductPrice());
            orderItem.setOrder(order);

            orderItems.add(orderItem);
        }
        // This line is actually redundant, as order is now marked as Managed, and its corresponding orderItem will also be cascaded
        // (provided if there is a cascade option for orderItem, and we didn't use GenerationType.IDENTITY, as IDENTITY make the entity flush immediately upon calling .save())
        orderItemRepository.saveAll(orderItems);


        List<Long> cartItemIdsToDelete = cartItems.stream()
                .map(cartItem -> {
            // Update the stock
            int orderedQuantity = cartItem.getQuantity();
            Product product = cartItem.getProduct();
            product.setQuantity(product.getQuantity() - orderedQuantity);
            productRepository.save(product);

            // Get the Ids to delete
            return product.getProductId();
        }).toList();

//        // Clear the cart
//        cartItemIdsToDelete.forEach(productId ->
//                cartService.deleteCartItemFromCart(productId)); // N + 1 queries problem

        // Clear the cart
        cartService.clearCart();

        // Send back the order summary
        List<OrderItemDTO> orderItemDTOS = orderItems.stream().map(orderItem -> {
            return OrderItemDTO.fromEntity(orderItem);
        }).toList();
        return OrderDTO.fromEntity(order, orderItemDTOS, PaymentDTO.fromEntity(payment));
    }

    @Override
    public OrderResponse getAllOrdersAdmin(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<Order> ordersPage = orderRepository.findAll(pageDetails);
        List<Order> orders = ordersPage.getContent();

        List<OrderDTO> orderDTOS = orders.stream().map(order -> {
            Payment payment = order.getPayment();
            PaymentDTO paymentDTO = PaymentDTO.fromEntity(payment);

            List<OrderItem> orderItems = order.getOrderItems();
            List<OrderItemDTO> orderItemDTOS = orderItems.stream().map(orderItem -> {
                return OrderItemDTO.fromEntity(orderItem);
            }).toList();

            return OrderDTO.fromEntity(order, orderItemDTOS, paymentDTO);
        }).toList();

        OrderResponse orderResponse = new OrderResponse();
        orderResponse.setContent(orderDTOS);
        orderResponse.setPageNumber(ordersPage.getNumber());
        orderResponse.setPageSize(ordersPage.getSize());
        orderResponse.setTotalElements(ordersPage.getTotalElements());
        orderResponse.setTotalPages(ordersPage.getTotalPages());
        orderResponse.setLastPage(ordersPage.isLast());

        return orderResponse;
    }

    @Override
    public OrderResponse getAllOrdersSeller(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        User seller = authUtils.loggedInUser();

        // Find all orders that have at least one product sell by the seller
        Page<Order> ordersPage = orderRepository.findAll(pageDetails);
        List<Order> sellerOrders = ordersPage.getContent().stream().filter(order ->
                order.getOrderItems()
                        .stream().anyMatch(orderItem -> {
                            Long productId = orderItem.getProductId();
                            Optional<Product> productOptional = productRepository.findById(productId);
                            return productOptional.map(product -> product.getUser().getUserId().equals(seller.getUserId())).orElse(false);
                        })
        ).toList();

        List<OrderDTO> orderDTOS = sellerOrders.stream().map(order -> {
            Payment payment = order.getPayment();
            PaymentDTO paymentDTO = PaymentDTO.fromEntity(payment);

            List<OrderItem> orderItems = order.getOrderItems();
            List<OrderItemDTO> orderItemDTOS = orderItems.stream().map(orderItem -> {
                return OrderItemDTO.fromEntity(orderItem);
            }).toList();

            return OrderDTO.fromEntity(order, orderItemDTOS, paymentDTO);
        }).toList();

        OrderResponse orderResponse = new OrderResponse();
        orderResponse.setContent(orderDTOS);
        orderResponse.setPageNumber(ordersPage.getNumber());
        orderResponse.setPageSize(ordersPage.getSize());
        orderResponse.setTotalElements(ordersPage.getTotalElements());
        orderResponse.setTotalPages(ordersPage.getTotalPages());
        orderResponse.setLastPage(ordersPage.isLast());

        return orderResponse;
    }

    @Override
    public OrderDTO updateOrderAdmin(Long orderId, String newOrderStatus) {
        Optional<Order> orderOptional = orderRepository.findById(orderId);
        if (orderOptional.isEmpty()) {
            throw new ResourceNotFoundException("Order", "orderId", orderId);
        }
        Order order = orderOptional.get();
        order.setOrderStatus(newOrderStatus);
        Order updatedOrder = orderRepository.save(order);

        Payment payment = updatedOrder.getPayment();
        PaymentDTO paymentDTO = PaymentDTO.fromEntity(payment);

        List<OrderItem> orderItems = updatedOrder.getOrderItems();
        List<OrderItemDTO> orderItemDTOS = orderItems.stream().map(orderItem -> {
            return OrderItemDTO.fromEntity(orderItem);
        }).toList();

        return OrderDTO.fromEntity(updatedOrder, orderItemDTOS, paymentDTO);
    }

    @Override
    public OrderDTO updateOrderSeller(Long orderId, String newOrderStatus) {
        Optional<Order> orderOptional = orderRepository.findById(orderId);
        if (orderOptional.isEmpty()) {
            throw new ResourceNotFoundException("Order", "orderId", orderId);
        }
        Order order = orderOptional.get();
        order.setOrderStatus(newOrderStatus);
        Order updatedOrder = orderRepository.save(order);

        Payment payment = updatedOrder.getPayment();
        PaymentDTO paymentDTO = PaymentDTO.fromEntity(payment);

        List<OrderItem> orderItems = updatedOrder.getOrderItems();
        List<OrderItemDTO> orderItemDTOS = orderItems.stream().map(orderItem -> {
            return OrderItemDTO.fromEntity(orderItem);
        }).toList();

        return OrderDTO.fromEntity(updatedOrder, orderItemDTOS, paymentDTO);
    }

    /*
 Just for testing purpose, items after Order is placed should not be modified
    @Override
    @Transactional
    public String deleteOrderItemFromMultipleOrders(List<Order> orders, Long productId){
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();

        orders.forEach(order -> {
            Optional<OrderItem> orderItemOptional = orderItemRepository.findOrderItemByOrderIdAndProductId(order.getOrderId(), productId);
            if (orderItemOptional.isEmpty()) {
                throw new ResourceNotFoundException("OrderItem", "productId", productId);
            }
            OrderItem orderItem = orderItemOptional.get();
            order.setTotalAmount(order.getTotalAmount() - (orderItem.getQuantity() * orderItem.getOrderedPrice()));
            order.removeOrderItem(orderItem);
            orderRepository.save(order);

            orderItemRepository.deleteById(orderItem.getOrderItemId());
        });
        return "Order Items deleted successfully";
    }
*/
}
