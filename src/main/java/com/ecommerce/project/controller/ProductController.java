package com.ecommerce.project.controller;

import com.ecommerce.project.config.AppConstant;
import com.ecommerce.project.model.Product;
import com.ecommerce.project.payload.ProductDTO;
import com.ecommerce.project.payload.ProductResponse;
import com.ecommerce.project.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Add new product
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Add new product for admin usage", description = "Add a new product to the current authenticated user")
    @PostMapping("/admin/categories/{categoryId}/product")
    public ResponseEntity<ProductDTO> addNewProductAdmin(@Parameter(description = "ID of the category you wish to add product to") @PathVariable Long categoryId,
                                                    @Valid @RequestBody ProductDTO productDTO) {
        return new ResponseEntity<>(productService.addNewProductAdmin(categoryId, productDTO), HttpStatus.CREATED);
    }

    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Add new product for seller usage", description = "Add a new product to the current authenticated seller")
    @PostMapping("/seller/categories/{categoryId}/product")
    public ResponseEntity<ProductDTO> addNewProductSeller(@Parameter(description = "ID of the category you wish to add product to") @PathVariable Long categoryId,
                                                    @Valid @RequestBody ProductDTO productDTO) {
        return new ResponseEntity<>(productService.addNewProductSeller(categoryId, productDTO), HttpStatus.CREATED);
    }

    // Get all products (based on query parameters)
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Get all products", description = "Get all available products")
    @GetMapping("/public/products")
    public ResponseEntity<ProductResponse> getAllProducts(@RequestParam(name = "category", required = false) String categoryName,
                                                          @RequestParam(name = "keyword", required = false) String keyword,
                                                          @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
                                                          @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
                                                          @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_PRODUCTS_BY, required = false) String sortBy,
                                                          @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder) {
        return new ResponseEntity<>(productService.getAllProducts(categoryName, keyword, pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Get all products for admin usage
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Get all products for admin", description = "Get all available products for admin usage")
    @GetMapping("/admin/products")
    public ResponseEntity<ProductResponse> getAllProductsAdmin(@RequestParam(name = "category", required = false) String categoryName,
                                                               @RequestParam(name = "keyword", required = false) String keyword,
                                                               @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
                                                               @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
                                                               @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_PRODUCTS_BY, required = false) String sortBy,
                                                               @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder) {
        return new ResponseEntity<>(productService.getAllProductsAdmin(categoryName, keyword, pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Get all products for seller usage
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Get all products for seller", description = "Get all available products for seller usage")
    @GetMapping("/seller/products")
    public ResponseEntity<ProductResponse> getAllProductsSeller(@RequestParam(name = "category", required = false) String categoryName,
                                                                @RequestParam(name = "keyword", required = false) String keyword,
                                                                @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
                                                                @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
                                                                @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_PRODUCTS_BY, required = false) String sortBy,
                                                                @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder) {
        return new ResponseEntity<>(productService.getAllProductsSeller(categoryName, keyword, pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Get Products by Category
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Get products by category", description = "Get all products with a specified categoryId")
    @GetMapping("/public/categories/{categoryId}/product")
    public ResponseEntity<ProductResponse> getProductsByCategory(@Parameter(description = "ID of the category you use to filter products") @PathVariable Long categoryId,
                                                                 @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
                                                                 @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
                                                                 @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_PRODUCTS_BY, required = false) String sortBy,
                                                                 @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder) {
        return new ResponseEntity<>(productService.getProductsByCategory(categoryId, pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Get Products by keyword
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Get products by keyword", description = "Get all products associated with keyword")
    @GetMapping("/public/products/keyword/{keyword}")
    public ResponseEntity<ProductResponse> getProductsByKeyword(@Parameter(description = "Keyword you use to filter products") @PathVariable String keyword,
                                                                @RequestParam(name = "pageNumber", defaultValue = AppConstant.PAGE_NUMBER, required = false) Integer pageNumber,
                                                                @RequestParam(name = "pageSize", defaultValue = AppConstant.PAGE_SIZE, required = false) Integer pageSize,
                                                                @RequestParam(name = "sortBy", defaultValue = AppConstant.SORT_PRODUCTS_BY, required = false) String sortBy,
                                                                @RequestParam(name = "sortOrder", defaultValue = AppConstant.SORT_DIR, required = false) String sortOrder) {
        return new ResponseEntity<>(productService.getProductsByKeyword(keyword, pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

    // Update Product
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Update product for admin usage", description = "Update product for admin usage")
    @PutMapping("/admin/products/{productId}")
    public ResponseEntity<ProductDTO> updateProductAdmin(@Parameter(description = "ID of the product you want to update") @PathVariable Long productId,
                                                    @Valid @RequestBody ProductDTO productDTO) {
        return new ResponseEntity<>(productService.updateProductAdmin(productId, productDTO), HttpStatus.OK);
    }

    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Update product for seller usage", description = "Update product for seller usage")
    @PutMapping("/seller/products/{productId}")
    public ResponseEntity<ProductDTO> updateProductSeller(@Parameter(description = "ID of the product you want to update") @PathVariable Long productId,
                                                         @Valid @RequestBody ProductDTO productDTO) {
        return new ResponseEntity<>(productService.updateProductSeller(productId, productDTO), HttpStatus.OK);
    }

    // Delete Product
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Delete product for admin usage", description = "Delete product for admin usage")
    @DeleteMapping("/admin/products/{productId}")
    public ResponseEntity<ProductDTO> deleteProductAdmin(@Parameter(description = "ID of the product you want to delete") @PathVariable Long productId) {
        ProductDTO deletedProduct = productService.deleteProductAdmin(productId);
        return new ResponseEntity<>(deletedProduct, HttpStatus.OK);
    }

    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Delete product for seller usage", description = "Delete product for seller usage")
    @DeleteMapping("/seller/products/{productId}")
    public ResponseEntity<ProductDTO> deleteProductSeller(@Parameter(description = "ID of the product you want to delete") @PathVariable Long productId) {
        ProductDTO deletedProduct = productService.deleteProductSeller(productId);
        return new ResponseEntity<>(deletedProduct, HttpStatus.OK);
    }

    // Update Product image
    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Update product image for admin usage", description = "Update product image for admin usage")
    @PutMapping("/admin/products/{productId}/image")
    public ResponseEntity<ProductDTO> updateProductImageAdmin(@Parameter(description = "ID of the product you want to update its image") @PathVariable Long productId,
                                                     @RequestParam("image")MultipartFile image) throws IOException {
        return new ResponseEntity<>(productService.updateProductImageAdmin(productId, image), HttpStatus.OK);
    }

    @Tag(name = "Product APIs", description = "APIs for managing products")
    @Operation(summary = "Update product image for seller usage", description = "Update product image for seller usage")
    @PutMapping("/seller/products/{productId}/image")
    public ResponseEntity<ProductDTO> updateProductImageSeller(@Parameter(description = "ID of the product you want to update its image") @PathVariable Long productId,
                                                              @RequestParam("image")MultipartFile image) throws IOException {
        return new ResponseEntity<>(productService.updateProductImageSeller(productId, image), HttpStatus.OK);
    }
}
