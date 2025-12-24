package com.ecommerce.project.service;

import com.ecommerce.project.payload.ProductDTO;
import com.ecommerce.project.payload.ProductResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface ProductService {
    ProductDTO addNewProductAdmin(Long productId, ProductDTO productDTO);
    ProductDTO addNewProductSeller(Long productId, ProductDTO productDTO);
    ProductResponse getAllProducts(String categoryName, String keyword,Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    ProductResponse getAllProductsAdmin(String categoryName, String keyword,Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    ProductResponse getAllProductsSeller(String categoryName, String keyword,Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    ProductResponse getProductsByCategory(Long categoryId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    ProductResponse getProductsByKeyword(String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    ProductDTO updateProductAdmin(Long productId, ProductDTO productDTO);
    ProductDTO updateProductSeller(Long productId, ProductDTO productDTO);
    ProductDTO updateProductImageAdmin(Long productId, MultipartFile image) throws IOException;
    ProductDTO updateProductImageSeller(Long productId, MultipartFile image) throws IOException;
    ProductDTO deleteProductAdmin(Long productId);
    ProductDTO deleteProductSeller(Long productId);
    Long getProductCount();
}
