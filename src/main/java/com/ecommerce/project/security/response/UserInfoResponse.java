package com.ecommerce.project.security.response;

import org.springframework.http.ResponseCookie;

import java.util.List;

public class UserInfoResponse {

    private Long id;
    private String jwtToken;
    private ResponseCookie jwtCookie;
    private String email;
    private String username;
    private List<String> roles;

    public UserInfoResponse(Long id, String jwtToken, String email, String username, List<String> roles) {
        this.id = id;
        this.jwtToken = jwtToken;
        this.email = email;
        this.username = username;
        this.roles = roles;
    }

    public UserInfoResponse(Long id, ResponseCookie jwtCookie, String email, String username, List<String> roles) {
        this.id = id;
        this.jwtCookie = jwtCookie;
        this.email = email;
        this.username = username;
        this.roles = roles;
    }

    public UserInfoResponse(Long id, String jwtToken, ResponseCookie jwtCookie, String email, String username, List<String> roles) {
        this.id = id;
        this.jwtToken = jwtToken;
        this.jwtCookie = jwtCookie;
        this.email = email;
        this.username = username;
        this.roles = roles;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJwtToken() {
        return jwtToken;
    }

    public void setJwtToken(String jwtToken) {
        this.jwtToken = jwtToken;
    }

    public ResponseCookie getJwtCookie() {
        return jwtCookie;
    }

    public void setJwtCookie(ResponseCookie jwtCookie) {
        this.jwtCookie = jwtCookie;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public List<String> getRoles() {
        return roles;
    }

    public void setRoles(List<String> roles) {
        this.roles = roles;
    }
}
