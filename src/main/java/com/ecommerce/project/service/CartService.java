package com.ecommerce.project.service;

import com.ecommerce.project.model.Cart;
import com.ecommerce.project.payload.CartDTO;
import com.ecommerce.project.payload.CartItemDTO;
import com.ecommerce.project.payload.CartResponse;
import jakarta.transaction.Transactional;

import java.util.List;

public interface CartService {
    CartDTO addProductToCart(Long productId, Integer quantity);
    String createOrUpdateCart(List<CartItemDTO> cartItemDTOS);
    List<CartDTO> getAllCarts();
    CartDTO getUserCart();
    String clearCart();
    CartDTO deleteCartItemFromUserCart(Long productId);

    @Transactional
    String deleteCartItemFromMultipleCarts(List<Cart> carts, Long productId);

    @Transactional
    CartDTO updateCartItemQuantity(Long productId, int quantity);

    void updateProductInCarts(List<Cart> carts, Long productId);


}
