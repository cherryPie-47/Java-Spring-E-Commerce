package com.ecommerce.project.payload;

import com.ecommerce.project.model.Address;

import java.util.Map;

public class StripePaymentDTO {
    private Long amount;
    private String currency;
    private String email;
    private String username;
    private String description;
    private String addressId;
    private String building;
    private String street;
    private String state;
    private String country;
    private String zipcode;
    private Map<String, String> metadata;

    public StripePaymentDTO(Map<String, String> metadata, String zipcode, String country, String state, String street, String building, String addressId, String description, String username, String email, String currency, Long amount) {
        this.metadata = metadata;
        this.zipcode = zipcode;
        this.country = country;
        this.state = state;
        this.street = street;
        this.building = building;
        this.addressId = addressId;
        this.description = description;
        this.username = username;
        this.email = email;
        this.currency = currency;
        this.amount = amount;
    }

    public Long getAmount() {
        return amount;
    }

    public void setAmount(Long amount) {
        this.amount = amount;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Map<String, String> getMetadata() {
        return metadata;
    }

    public void setMetadata(Map<String, String> metadata) {
        this.metadata = metadata;
    }

    public String getBuilding() {
        return building;
    }

    public void setBuilding(String building) {
        this.building = building;
    }

    public String getStreet() {
        return street;
    }

    public void setStreet(String street) {
        this.street = street;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getZipcode() {
        return zipcode;
    }

    public void setZipcode(String zipcode) {
        this.zipcode = zipcode;
    }

    public String getAddressId() {
        return addressId;
    }

    public void setAddressId(String addressId) {
        this.addressId = addressId;
    }

    @Override
    public String toString() {
        return "StripePaymentDTO{" +
                "amount=" + amount +
                ", currency='" + currency + '\'' +
                ", email='" + email + '\'' +
                ", username='" + username + '\'' +
                ", description='" + description + '\'' +
                ", addressId='" + addressId + '\'' +
                ", building='" + building + '\'' +
                ", street='" + street + '\'' +
                ", state='" + state + '\'' +
                ", country='" + country + '\'' +
                ", zipcode='" + zipcode + '\'' +
                ", metadata=" + metadata +
                '}';
    }
}
