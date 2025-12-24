package com.ecommerce.project.service;

import com.ecommerce.project.exceptions.APIException;
import com.ecommerce.project.exceptions.ResourceNotFoundException;
import com.ecommerce.project.model.Cart;
import com.ecommerce.project.model.CartItem;
import com.ecommerce.project.model.Product;
import com.ecommerce.project.payload.CartDTO;
import com.ecommerce.project.payload.CartItemDTO;
import com.ecommerce.project.payload.CartResponse;
import com.ecommerce.project.payload.ProductDTO;
import com.ecommerce.project.repositories.CartItemRepository;
import com.ecommerce.project.repositories.CartRepository;
import com.ecommerce.project.repositories.ProductRepository;
import com.ecommerce.project.repositories.UserRepository;
import com.ecommerce.project.utils.AuthUtils;
import jakarta.transaction.Transactional;
import org.hibernate.Hibernate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class CartServiceImpl implements CartService{

    public final CartRepository cartRepository;

    public final CartItemRepository cartItemRepository;

    public final ProductRepository productRepository;

    public final UserRepository userRepository;

    public final AuthUtils authUtils;

    public CartServiceImpl(CartRepository cartRepository,
                           CartItemRepository cartItemRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository,
                           AuthUtils authUtils) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.authUtils = authUtils;
    }

    @Override
    public CartDTO addProductToCart(Long productId, Integer quantity) {
        // Find existing cart or create one
        Cart cart = createCart();

        // Retrieve Product details
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();

        // Perform validations
        /*
        Here we check if the cart item is already existed first, then check for the product quantity later, doesn't make
        sense in terms of code optimization, but it's for a better user experience
        */
        Optional<CartItem> cartItemOptional = cartItemRepository.findCartItemByCartIdAndProductId(
                cart.getCartId(),
                productId
        );
        if (cartItemOptional.isPresent()) {
            throw new APIException(String.format("Product %s already exists in the cart", product.getProductName()));
        }
        if (product.getQuantity() == 0) {
            throw new APIException(String.format("Product %s is not available", product.getProductName()));
        }
        if (product.getQuantity() < quantity) {
            throw new APIException(String.format("Product %s only has %d left in stock", product.getProductName(), product.getQuantity()));
        }

        // Create Cart Item
        CartItem newCartItem = new CartItem();
        newCartItem.setProduct(product);
        newCartItem.setCart(cart);
        newCartItem.setQuantity(quantity);
        newCartItem.setDiscount(product.getDiscount());
        newCartItem.setProductPrice(product.getSpecialPrice());

        cartItemRepository.save(newCartItem);

        cart.setTotalPrice(cart.getTotalPrice() + (product.getSpecialPrice() * quantity));

        cartRepository.save(cart);

        // Return updated CartDTO
        List<CartItem> cartItems = cart.getCartItems();

        List<ProductDTO> productDTOS = cartItems.stream().map(item -> {
            ProductDTO productDTO = ProductDTO.fromEntity(item.getProduct());
            productDTO.setQuantity(item.getQuantity());
            return productDTO;
        }).toList();

        return CartDTO.fromEntity(cart, productDTOS);
    }

    @Transactional
    @Override
    public String createOrUpdateCart(List<CartItemDTO> cartItemDTOS) {
        // Get the current cart or create a new one
        Cart newCart = createCart();

        // If there is items in the cart, delete all of it, there is a race condition edge case when the front-end is on Strict Mode
        if (!newCart.getCartItems().isEmpty() || newCart.getCartId() != null) {
            cartItemRepository.deleteAllByCartId(newCart.getCartId()); // Because cascade and orphanRemoval don't work, so we need to manually delete the cart items
            newCart.getCartItems().clear(); // Also clear the in-memory context
        }
        // Single-element array to hold the mutable double value
        final double[] totalPriceHolder = new double[] {0.00};

        // Create a list of cartItem from cartItemDTO, update each corresponding Product and compute the totalPrice
        cartItemDTOS.forEach(cartItemDTO -> {
                    CartItem cartItem = CartItemDTO.toEntity(cartItemDTO);

                    Long productId = cartItemDTO.getProductId();
                    Optional<Product> productOptional = productRepository.findById(productId);
                    if (productOptional.isEmpty()) {
                        throw new ResourceNotFoundException("Product", "productId", productId);
                    }
                    // Update product stock and total price
                    Product product = productOptional.get();
//            product.setQuantity(product.getQuantity() - cartItemDTO.getQuantity());
                    totalPriceHolder[0] += product.getSpecialPrice() * cartItemDTO.getQuantity();

                    // Set the bidirectional relationship
                    cartItem.setProduct(product);
                    product.setCartItem(cartItem); // We don't perform save on Product, so we need to set the bidirectional relationship
                    cartItem.setCart(newCart); // Set the relationship explicitly only on the owning side
                });
        // Update the cart's total and save it
        newCart.setTotalPrice(totalPriceHolder[0]);
        cartRepository.save(newCart);
        return "Cart is created/updated with the new items successfully";
    }

    @Override
    public List<CartDTO> getAllCarts() {
        List<Cart> carts = cartRepository.findAll();
        if (carts.isEmpty()) {
            throw new APIException("No cart exists");
        }
        List<CartDTO> cartDTOS = carts.stream()
                .map(cart -> {
                    List<ProductDTO> productDTOS = cart.getCartItems().stream()
                            .map(cartItem -> {
                                ProductDTO productDTO = ProductDTO.fromEntity(cartItem.getProduct());
                                productDTO.setQuantity(cartItem.getQuantity());
                                return productDTO;
                            }).toList();
                    return CartDTO.fromEntity(cart, productDTOS);
                }).toList();
        return cartDTOS;
    }

    @Override
    public CartDTO getUserCart() {
        Optional<Cart> cartOptional = cartRepository.findCartByEmail(authUtils.loggedInEmail());
        if (cartOptional.isEmpty()) {
            throw new ResourceNotFoundException("Cart", "email", authUtils.loggedInEmail());
        }
        Cart cart = cartOptional.get();
        List<ProductDTO> productDTOS = cart.getCartItems().stream()
                .map(cartItem -> {
                    ProductDTO productDTO = ProductDTO.fromEntity(cartItem.getProduct());
                    productDTO.setQuantity(cartItem.getQuantity());
                    return productDTO;
                }).toList();
        return CartDTO.fromEntity(cart, productDTOS);
    }

    @Transactional
    @Override
    public String clearCart() {
        Optional<Cart> cartOptional = cartRepository.findCartByEmail(authUtils.loggedInEmail());
        if (cartOptional.isEmpty()) {
            throw new ResourceNotFoundException("Cart", "email", authUtils.loggedInEmail());
        }
        Cart cart = cartOptional.get();
        // We can safely delete CartItem, because it holds Product and Cart foreign key
        cartItemRepository.deleteAllByCartId(cart.getCartId());
        cart.getCartItems().clear();
        cart.setTotalPrice(0);
        cartRepository.save(cart);
        return "Cart Cleared Successfully";
    }

    @Override
    public CartDTO deleteCartItemFromUserCart(Long productId) {
        Optional<Cart> cartOptional = cartRepository.findCartByEmail(authUtils.loggedInEmail());
        if (cartOptional.isEmpty()) {
            throw new ResourceNotFoundException("Cart", "email", authUtils.loggedInEmail());
        }
        Cart cart = cartOptional.get();

        Optional<CartItem> cartItemOptional = cartItemRepository.findCartItemByCartIdAndProductId(
                cart.getCartId(),
                productId
        );
        if (cartItemOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        CartItem cartItem = cartItemOptional.get();

        // Redundant, we don't need to fetch Product and update its CartItem list, just directly delete CartItem is enough
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();
        product.removeCartItem(cartItem);
        productRepository.save(product);

        cart.setTotalPrice(cart.getTotalPrice() - (cartItem.getQuantity() * cartItem.getProductPrice()));
        cart.removeCartItem(cartItem);
        cartRepository.save(cart);

        // Here we directly remove the CartItem (child entity) from the database, it won't face N+1 SQL problem
        // But we have to manually manage the relationship in in-memory state (for in-memory consistency)
        // cart.getCartItems().remove(cartItem);
        cartItemRepository.deleteCartItemByCartIdAndProductId(cart.getCartId(), productId); // deleteById is enough

        // Or we could un-link the in-memory relationship first, then save (persist/merge) the cart to the database
        // JPA will automatically query a DELETE the child entity, provided orphanRemoval = true in parent entity
        /*
        cart.getCartItems().remove(cartItem);
        cartRepository.save(cart);
         */

        List<ProductDTO> productDTOS = cart.getCartItems().stream()
                .map(ci -> {
                    ProductDTO productDTO = ProductDTO.fromEntity(ci.getProduct());
                    productDTO.setQuantity(cartItem.getQuantity());
                    return productDTO;
                }).toList();
        return CartDTO.fromEntity(cart, productDTOS);
    }

    @Override
    @Transactional
    // This is an intermediary method (for Product deletion), so instead of accepting a list of cartIds, it accepts a list of cart entity (avoid redundant query)
    public String deleteCartItemFromMultipleCarts(List<Cart> carts, Long productId){
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }

        carts.forEach(cart -> {
            Optional<CartItem> cartItemOptional = cartItemRepository.findCartItemByCartIdAndProductId(cart.getCartId(), productId);
            if (cartItemOptional.isEmpty()) {
                throw new ResourceNotFoundException("CartItem", "productId", productId);
            }
            CartItem cartItem = cartItemOptional.get();

            double reductionAmount = cartItem.getQuantity() * cartItem.getProductPrice();
            System.out.println("Cart ID: " + cart.getCartId());
            System.out.println("Current Total: " + cart.getTotalPrice());
            System.out.println("Quantity: " + cartItem.getQuantity());
            System.out.println("Price: " + cartItem.getProductPrice());
            System.out.println("Amount to subtract: " + reductionAmount);
            cart.setTotalPrice(cart.getTotalPrice() - reductionAmount);
            System.out.println("After Total: " + cart.getTotalPrice());

//            double reductionAmount = cartItem.getQuantity() * cartItem.getProductPrice();
//            cart.setTotalPrice(cart.getTotalPrice() - reductionAmount);
            cart.removeCartItem(cartItem);
            cartRepository.save(cart);

//            cartItemRepository.deleteById(cartItem.getCartItemId());
        });
        return "Cart Items deleted successfully";
    }

    @Transactional
    @Override
    public CartDTO updateCartItemQuantity(Long productId, int quantity) {
        Optional<Cart> cartOptional = cartRepository.findCartByEmail(authUtils.loggedInEmail());
        if (cartOptional.isEmpty()) {
            throw new ResourceNotFoundException("Cart", "email", authUtils.loggedInEmail());
        }
        Cart cart = cartOptional.get();

        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();
        if (product.getQuantity() == 0) {
            throw new APIException(String.format("Product %s is not available", product.getProductName()));
        }
        if (product.getQuantity() < quantity) {
            throw new APIException(String.format("Product %s only has %d left in stock", product.getProductName(), product.getQuantity()));
        }

        Optional<CartItem> cartItemOptional = cartItemRepository.findCartItemByCartIdAndProductId(
                cart.getCartId(),
                productId
        );
        if (cartItemOptional.isEmpty()) {
            throw new APIException(String.format("Product %s is not available in the cart", product.getProductName()));
        }
        CartItem cartItem = cartItemOptional.get();


        int newQuantity = cartItem.getQuantity() + quantity;
        if (newQuantity > product.getQuantity()) {
            throw new APIException(String.format("Product %s only has %d left in stock", product.getProductName(), product.getQuantity()));
        } else if (newQuantity < 0) {
            throw new APIException(String.format("Quantity for product %s cannot be lower than 0", product.getProductName()));
        } else if (newQuantity == 0) {
            // If we reduce quantity to 0, then delete the CartItem
            return deleteCartItemFromUserCart(productId);
        }

        // This is for when product price was updated beforehand
        double cartPriceWithoutCartItem = cart.getTotalPrice() -
                (cartItem.getQuantity() * cartItem.getProductPrice());

        cartItem.setProductPrice(product.getSpecialPrice());
        cartItem.setDiscount(product.getDiscount());

        cartItem.setQuantity(newQuantity);

        cart.setTotalPrice(cartPriceWithoutCartItem + (cartItem.getProductPrice() * newQuantity));

        cartItemRepository.save(cartItem);
        cartRepository.save(cart);

        List<ProductDTO> productDTOS = cart.getCartItems().stream()
                        .map(ci -> {
                            ProductDTO productDTO = ProductDTO.fromEntity(ci.getProduct());
                            productDTO.setQuantity(cartItem.getQuantity());
                            return productDTO;
                        }).toList();
        return CartDTO.fromEntity(cart, productDTOS);
    }

    @Override
    // This is an intermediary method
    public void updateProductInCarts(List<Cart> carts, Long productId) {

        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();

        carts.forEach(cart -> {
            Optional<CartItem> cartItemOptional = cartItemRepository.findCartItemByCartIdAndProductId(
                    cart.getCartId(),
                    productId
            );
            if (cartItemOptional.isEmpty()) {
                // Safety check for input list of Cart
                throw new APIException(String.format("Product %s is not in the cart", product.getProductName()));
            }
            CartItem cartItem = cartItemOptional.get();

            double cartPriceWithoutCartItem = cart.getTotalPrice() -
                    (cartItem.getProductPrice() * cartItem.getQuantity());
            cartItem.setProductPrice(product.getSpecialPrice());
            cartItem.setDiscount(product.getDiscount());
            cartItemRepository.save(cartItem);

            cart.setTotalPrice(cartPriceWithoutCartItem + (cartItem.getProductPrice() * cartItem.getQuantity()));
            cartRepository.save(cart);
        });
    }

    private Cart createCart() {
        String userEmail = authUtils.loggedInEmail();
        Optional<Cart> userCartOptional = cartRepository.findCartByEmail(userEmail);
        if (userCartOptional.isPresent()) {
            Cart cart = userCartOptional.get();
            // Force initialization of the collection while still in a managed state
            Hibernate.initialize(cart.getCartItems());
            return cart;
        }
        Cart newCart = new Cart();
        newCart.setTotalPrice(0.00);
        newCart.setUser(authUtils.loggedInUser());
        return cartRepository.save(newCart);
    }

}
