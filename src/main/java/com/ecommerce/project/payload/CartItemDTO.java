package com.ecommerce.project.payload;

import com.ecommerce.project.model.CartItem;

public class CartItemDTO {

    private Long cartItemId;

    private Long productId;

    private CartDTO cartDTO;

    private Integer quantity;

    private double discount;

    private double productPrice;

    public CartItemDTO() {
    }

    public CartItemDTO(Long cartItemId, Long productId, CartDTO cartDTO, Integer quantity, double discount, double productPrice) {
        this.cartItemId = cartItemId;
        this.productId = productId;
        this.cartDTO = cartDTO;
        this.quantity = quantity;
        this.discount = discount;
        this.productPrice = productPrice;
    }

    public Long getCartItemId() {
        return cartItemId;
    }

    public void setCartItemId(Long cartItemId) {
        this.cartItemId = cartItemId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public CartDTO getCartDTO() {
        return cartDTO;
    }

    public void setCartDTO(CartDTO cartDTO) {
        this.cartDTO = cartDTO;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getProductPrice() {
        return productPrice;
    }

    public void setProductPrice(double productPrice) {
        this.productPrice = productPrice;
    }

    public static CartItem toEntity(CartItemDTO cartItemDTO) {
        CartItem cartItem = new CartItem();

        cartItem.setCartItemId(cartItemDTO.getCartItemId());
        cartItem.setQuantity(cartItemDTO.getQuantity());
        cartItem.setDiscount(cartItemDTO.getDiscount());
        cartItem.setProductPrice(cartItemDTO.getProductPrice());
        return cartItem;
    }
}
