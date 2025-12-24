package com.ecommerce.project.service;

import com.ecommerce.project.exceptions.APIException;
import com.ecommerce.project.exceptions.ResourceNotFoundException;
import com.ecommerce.project.model.*;
import com.ecommerce.project.payload.CartDTO;
import com.ecommerce.project.payload.ProductDTO;
import com.ecommerce.project.payload.ProductResponse;
import com.ecommerce.project.repositories.CartRepository;
import com.ecommerce.project.repositories.CategoryRepository;
import com.ecommerce.project.repositories.OrderRepository;
import com.ecommerce.project.repositories.ProductRepository;
import com.ecommerce.project.utils.AuthUtils;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;

import java.util.List;
import java.util.Optional;


@Service
public class ProductServiceImpl implements ProductService{
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final FileService fileService;
    private final CartRepository cartRepository;
    private final CartService cartService;
    private final OrderRepository orderRepository;
    private final OrderService orderService;
    private final AuthUtils authUtils;

    @Value("${project.image}")
    private String path;

    @Value("${image.base.url}")
    private String imgBaseUrl;

    public ProductServiceImpl(ProductRepository productRepository,
                              CategoryRepository categoryRepository,
                              FileService fileService,
                              CartRepository cartRepository, CartService cartService, OrderRepository orderRepository, OrderService orderService, AuthUtils authUtils){
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.fileService = fileService;
        this.cartRepository = cartRepository;
        this.cartService = cartService;
        this.orderRepository = orderRepository;
        this.orderService = orderService;
        this.authUtils = authUtils;
    }

    // Add New Product
    @Override
    public ProductDTO addNewProductAdmin(Long categoryId, ProductDTO productDTO) {
        User user = authUtils.loggedInUser();
        Optional<Category> categoryOptional = categoryRepository.findById(categoryId);
        if (categoryOptional.isEmpty()) {
            throw new ResourceNotFoundException("Category", "categoryId", categoryId);
        }
        Optional<Product> productOptional = productRepository.findByProductName(productDTO.getProductName());
        if (productOptional.isPresent()) {
            throw new APIException(String.format("Product with productName: %s is already existed", productDTO.getProductName()));
        }
        // Sequential Scanning method (Collection Load) is inferior to DB Query
//        List<Product> products = categoryOptional.get().getProducts();
//        for (Product product : products) {
//            if (product.getProductName().equals(productDTO.getProductName())) {
//                throw new APIException(String.format("Product with productName: %s is already existed", productDTO.getProductName()));
//            }
//        }
        Product product = ProductDTO.toEntity(productDTO);
        product.setCategory(categoryOptional.get());
        product.setUser(user);
        user.setProduct(product); // Experimental
        double specialPrice = productDTO.getPrice() * ((100 - productDTO.getDiscount()) / 100);
        product.setSpecialPrice(specialPrice);

        Product savedProduct = productRepository.save(product);
        return ProductDTO.fromEntity(savedProduct);
    }

    @Override
    public ProductDTO addNewProductSeller(Long categoryId, ProductDTO productDTO) {
        User user = authUtils.loggedInUser();
        Optional<Category> categoryOptional = categoryRepository.findById(categoryId);
        if (categoryOptional.isEmpty()) {
            throw new ResourceNotFoundException("Category", "categoryId", categoryId);
        }
        Optional<Product> productOptional = productRepository.findByProductName(productDTO.getProductName());
        if (productOptional.isPresent()) {
            throw new APIException(String.format("Product with productName: %s is already existed", productDTO.getProductName()));
        }
        // Sequential Scanning method (Collection Load) is inferior to DB Query
//        List<Product> products = categoryOptional.get().getProducts();
//        for (Product product : products) {
//            if (product.getProductName().equals(productDTO.getProductName())) {
//                throw new APIException(String.format("Product with productName: %s is already existed", productDTO.getProductName()));
//            }
//        }
        Product product = ProductDTO.toEntity(productDTO);
        product.setCategory(categoryOptional.get());
        product.setUser(user);
        user.setProduct(product); // Experimental
        double specialPrice = productDTO.getPrice() * ((100 - productDTO.getDiscount()) / 100);
        product.setSpecialPrice(specialPrice);

        Product savedProduct = productRepository.save(product);
        return ProductDTO.fromEntity(savedProduct);
    }

    // Get All Product
    @Override
    public ProductResponse getAllProducts(String categoryName, String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Specification<Product> spec = Specification.unrestricted();
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%" + keyword.toLowerCase() + "%"));
        }
        if (categoryName != null && !categoryName.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(root.get("category").get("categoryName"), categoryName));
        }
        Page<Product> productPage = productRepository.findAll(spec, pageDetails);

        List<Product> products = productPage.getContent();
        if (products.isEmpty()) {
            throw new APIException("There is no product");
        }
        List<ProductDTO> productDTOS = products.stream().map(product -> {
            ProductDTO productDTO = ProductDTO.fromEntity(product);
            productDTO.setImage(constructImageUrl(productDTO.getImage()));
            return productDTO;
        }).toList();
        return new ProductResponse(productDTOS,
                productPage.getNumber(),
                productPage.getSize(),
                productPage.getTotalElements(),
                productPage.getTotalPages(),
                productPage.isLast());

//        List<Product> products = productRepository.findAll();
//        if (products.isEmpty()) {
//            throw new APIException("There is no product");
//        }
//        List<ProductDTO> productDTOS = products.stream().map(product -> ProductDTO.fromEntity(product)).toList();
//        return new ProductResponse(productDTOS);
    }

    @Override
    public ProductResponse getAllProductsAdmin(String categoryName, String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Specification<Product> spec = Specification.unrestricted();
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%" + keyword.toLowerCase() + "%"));
        }
        if (categoryName != null && !categoryName.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(root.get("category").get("categoryName"), categoryName));
        }
        Page<Product> productPage = productRepository.findAll(spec, pageDetails);

        List<Product> products = productPage.getContent();
        if (products.isEmpty()) {
            throw new APIException("There is no product");
        }
        List<ProductDTO> productDTOS = products.stream().map(product -> {
            ProductDTO productDTO = ProductDTO.fromEntity(product);
            productDTO.setImage(constructImageUrl(productDTO.getImage()));
            return productDTO;
        }).toList();
        return new ProductResponse(productDTOS,
                productPage.getNumber(),
                productPage.getSize(),
                productPage.getTotalElements(),
                productPage.getTotalPages(),
                productPage.isLast());
    }

    @Override
    public ProductResponse getAllProductsSeller(String categoryName, String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        User seller = authUtils.loggedInUser();
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Specification<Product> spec = Specification.unrestricted();
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%" + keyword.toLowerCase() + "%"));
        }
        if (categoryName != null && !categoryName.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(root.get("category").get("categoryName"), categoryName));
        }
        Page<Product> productPage = productRepository.findAll(spec, pageDetails);

        List<Product> products = productPage.getContent();
        if (products.isEmpty()) {
            throw new APIException("There is no product");
        }

        List<Product> sellerProducts = products.stream().filter(
                product -> product.getUser()
                        .getUserId().equals(seller.getUserId()))
                .toList();

        List<ProductDTO> productDTOS = sellerProducts.stream().map(product -> {
            ProductDTO productDTO = ProductDTO.fromEntity(product);
            productDTO.setImage(constructImageUrl(productDTO.getImage()));
            return productDTO;
        }).toList();
        return new ProductResponse(productDTOS,
                productPage.getNumber(),
                productPage.getSize(),
                productPage.getTotalElements(),
                productPage.getTotalPages(),
                productPage.isLast());
    }

    @Override
    public ProductResponse getProductsByCategory(Long categoryId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Optional<Category> categoryOptional = categoryRepository.findById(categoryId);
        if (categoryOptional.isEmpty()) {
            throw new ResourceNotFoundException("Category", "categoryId", categoryId);
        }

        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<Product> productsPage = productRepository.findAllByCategory(categoryOptional.get(), pageDetails);

        List<Product> products = productsPage.getContent();
        if (products.isEmpty()) {
            throw new ResourceNotFoundException("Product", "categoryId", categoryId);
        }
        List<ProductDTO> productDTOS = products.stream().map(product -> ProductDTO.fromEntity(product)).toList();
        return new ProductResponse(productDTOS,
                productsPage.getNumber(),
                productsPage.getSize(),
                productsPage.getTotalElements(),
                productsPage.getTotalPages(),
                productsPage.isLast());
    };

    @Override
    public ProductResponse getProductsByKeyword(String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Product> productsPage = productRepository.findAllByProductNameLikeIgnoreCase('%' + keyword + '%', pageDetails);

        List<Product> products = productsPage.getContent();
        if (products.isEmpty()) {
            throw new ResourceNotFoundException("Product", "keyword", keyword);
        }
        List<ProductDTO> productDTOS = products.stream().map(product -> ProductDTO.fromEntity(product)).toList();
        return new ProductResponse(productDTOS,
                productsPage.getNumber(),
                productsPage.getSize(),
                productsPage.getTotalElements(),
                productsPage.getTotalPages(),
                productsPage.isLast());
    }

    @Override
    public ProductDTO updateProductAdmin(Long productId, ProductDTO productDTO) {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }

        Product updatedProduct = ProductDTO.toEntity(productDTO);
        Product productFromDb = productOptional.get();

        if (updatedProduct.getProductName() != null) {
            productFromDb.setProductName(updatedProduct.getProductName());
        }
        if (updatedProduct.getDescription() != null) {
            productFromDb.setDescription(updatedProduct.getDescription());
        }
        if (updatedProduct.getQuantity() != null) {
            productFromDb.setQuantity(updatedProduct.getQuantity());
        }
        if (updatedProduct.getPrice() != 0.0) {
            productFromDb.setPrice(updatedProduct.getPrice());
        }
        if (updatedProduct.getDiscount() != 0.0) {
            productFromDb.setDiscount(updatedProduct.getDiscount());
        }
        productFromDb.setSpecialPrice(productFromDb.getPrice() * ((100 - productFromDb.getDiscount()) / 100));
        Product savedProduct = productRepository.save(productFromDb);

        Optional<List<Cart>> cartsOptional = cartRepository.findCartsByProductId(productId);
        cartsOptional.ifPresent(carts -> cartService.updateProductInCarts(carts, productId));

//        List<CartDTO> cartDTOS = carts.stream().map(cart -> {
//            List<ProductDTO> productDTOS = cart.getCartItems().stream().map(
//                    cartItem -> ProductDTO.fromEntity(cartItem.getProduct()))
//                    .toList();
//            return CartDTO.fromEntity(cart, productDTOS);
//        }).toList();

//        cartDTOS.forEach(cartDTO -> cartService.updateProductInCarts(productId));

        return ProductDTO.fromEntity(savedProduct);
    }

    @Override
    public ProductDTO updateProductSeller(Long productId, ProductDTO productDTO) {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }

        Product updatedProduct = ProductDTO.toEntity(productDTO);
        Product productFromDb = productOptional.get();

        if (updatedProduct.getProductName() != null) {
            productFromDb.setProductName(updatedProduct.getProductName());
        }
        if (updatedProduct.getDescription() != null) {
            productFromDb.setDescription(updatedProduct.getDescription());
        }
        if (updatedProduct.getQuantity() != null) {
            productFromDb.setQuantity(updatedProduct.getQuantity());
        }
        if (updatedProduct.getPrice() != 0.0) {
            productFromDb.setPrice(updatedProduct.getPrice());
        }
        if (updatedProduct.getDiscount() != 0.0) {
            productFromDb.setDiscount(updatedProduct.getDiscount());
        }
        productFromDb.setSpecialPrice(productFromDb.getPrice() * ((100 - productFromDb.getDiscount()) / 100));
        Product savedProduct = productRepository.save(productFromDb);

        Optional<List<Cart>> cartsOptional = cartRepository.findCartsByProductId(productId);
        cartsOptional.ifPresent(carts -> cartService.updateProductInCarts(carts, productId));

        return ProductDTO.fromEntity(savedProduct);
    }

    @Override
    public ProductDTO updateProductImageAdmin(Long productId, MultipartFile image) throws IOException {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }

        String path = "images/";
        String fileName = fileService.uploadImage(path, image);

        Product productFromDb = productOptional.get();
        productFromDb.setImage(fileName);

        ProductDTO productDTO = ProductDTO.fromEntity(productRepository.save(productFromDb));
        productDTO.setImage(constructImageUrl(productDTO.getImage()));

        return productDTO;
    }

    @Override
    public ProductDTO updateProductImageSeller(Long productId, MultipartFile image) throws IOException {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }

        String path = "images/";
        String fileName = fileService.uploadImage(path, image);

        Product productFromDb = productOptional.get();
        productFromDb.setImage(fileName);

        ProductDTO productDTO = ProductDTO.fromEntity(productRepository.save(productFromDb));
        productDTO.setImage(constructImageUrl(productDTO.getImage()));

        return productDTO;
    }

    @Transactional
    @Override
    public ProductDTO deleteProductAdmin(Long productId) {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();

        Optional<List<Cart>> cartsOptional = cartRepository.findCartsByProductId(productId);
        // Delete the associated CartItem in each Cart
        // We cannot directly delete the associated CartItem, as we'll need to re-calculate Cart totalPrice
        cartsOptional.ifPresent(carts -> cartService.deleteCartItemFromMultipleCarts(carts, productId));

        productRepository.delete(product);
        return ProductDTO.fromEntity(product);
    }

    @Transactional
    @Override
    public ProductDTO deleteProductSeller(Long productId) {
        Optional<Product> productOptional = productRepository.findById(productId);
        if (productOptional.isEmpty()) {
            throw new ResourceNotFoundException("Product", "productId", productId);
        }
        Product product = productOptional.get();

        Optional<List<Cart>> cartsOptional = cartRepository.findCartsByProductId(productId);
        // Delete the associated CartItem in each Cart
        // We cannot directly delete the associated CartItem, as we'll need to re-calculate Cart totalPrice
        cartsOptional.ifPresent(carts -> cartService.deleteCartItemFromMultipleCarts(carts, productId));

        productRepository.delete(product);
        return ProductDTO.fromEntity(product);
    }

    @Override
    public Long getProductCount() {
        return 0L;
    }

    private String constructImageUrl(String imageName) {
        return imgBaseUrl.endsWith("/") ? imgBaseUrl + imageName : imgBaseUrl + "/" + imageName;
    }
}
