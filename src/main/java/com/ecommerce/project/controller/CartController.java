package com.ecommerce.project.controller;

import com.ecommerce.project.payload.CartDTO;
import com.ecommerce.project.payload.CartItemDTO;
import com.ecommerce.project.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CartController {

    public final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Add a cart item to cart", description = "Add a cart item to cart")
    @PostMapping("/users/cart/products/{productId}/quantity/{quantity}")
    public ResponseEntity<CartDTO> addProductToCart(@Parameter(description = "ID of the cart you wish to add product to") @PathVariable Long cartId,
                                                    @Parameter(description = "ID of the product you wish to add to cart") @PathVariable Long productId,
                                                    @Parameter(description = "Number of products you wish to add") @PathVariable Integer quantity) {
        CartDTO cartDTO = cartService.addProductToCart(productId, quantity);
        return new ResponseEntity<>(cartDTO, HttpStatus.CREATED);
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Add a list of cart items to cart", description = "Add a list of cart items to cart")
    @PostMapping("/users/cart")
    public ResponseEntity<String> createOrUpdateCart(@Parameter(description = "The list of cart items you wish to add to cart")
                                                         @RequestBody List<CartItemDTO> cartItemDTOS) {
        String response = cartService.createOrUpdateCart(cartItemDTOS);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Get all carts", description = "Get a list of all existing carts")
    @GetMapping("/users/carts")
    public ResponseEntity<List<CartDTO>> getAllCarts() {
        List<CartDTO> cartDTOS = cartService.getAllCarts();
        return new ResponseEntity<>(cartDTOS, HttpStatus.OK);
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Get current user's cart", description = "Get the cart of the current authenticated user")
    @GetMapping("/users/cart")
    public ResponseEntity<CartDTO> getUserCart() {
        return new ResponseEntity<>(cartService.getUserCart(), HttpStatus.OK);
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Update cart item quantity", description = "Update a specified cart item in the cart")
    @PutMapping("/users/cart/products/{productId}/{operation}")
    public ResponseEntity<?> updateCartItemQuantity(@Parameter(description = "ID of the product you wish to update") @PathVariable Long productId,
                                                    @Parameter(description = "The operation you wish to perform (add/delete)") @PathVariable String operation) {
        return new ResponseEntity<>(cartService.updateCartItemQuantity(productId,
                operation.equalsIgnoreCase("delete") ? -1 : 1), HttpStatus.OK);
    }

    @DeleteMapping("/users/cart")
    public ResponseEntity<String> clearCart() {
        String response = cartService.clearCart();
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @Tag(name = "Cart APIs", description = "APIs for managing carts")
    @Operation(summary = "Delete cart item from cart", description = "Delete a specified cart item in the cart")
    @DeleteMapping("/users/cart/products/{productId}")
    public ResponseEntity<CartDTO> deleteCartItemFromUserCart(@Parameter(description = "ID of the product you want to delete") @PathVariable Long productId) {
        CartDTO status = cartService.deleteCartItemFromUserCart(productId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
