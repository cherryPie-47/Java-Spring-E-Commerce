package com.ecommerce.project.service;

import com.ecommerce.project.payload.StripePaymentDTO;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.Customer;
import com.stripe.model.CustomerSearchResult;
import com.stripe.model.PaymentIntent;
import com.stripe.param.CustomerCreateParams;
import com.stripe.param.CustomerSearchParams;
import com.stripe.param.PaymentIntentCreateParams;
import jakarta.annotation.PostConstruct;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@Transactional
public class StripeServiceImpl implements StripeService{

    @Value("${stripe.secret.key}")
    private String stripeApiKey;

    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeApiKey;
    }

    @Override
    public PaymentIntent createPaymentIntent(StripePaymentDTO stripePaymentDTO) throws StripeException {
        System.out.println("STRIPE PAYMENT DTO: " + stripePaymentDTO.toString());
        // Retrieve the Customer
        CustomerSearchParams searchParams = CustomerSearchParams.builder()
                .setQuery(String.format("email: '%s'", stripePaymentDTO.getEmail()))
                .build();
        CustomerSearchResult customers = Customer.search(searchParams);

        Customer customer;
        if (!customers.getData().isEmpty()) { //
            // Fetch the first existing Customer
            customer = customers.getData().getFirst();
        } else {
            // Create a new Customer
            CustomerCreateParams customerParams = CustomerCreateParams.builder()
                    .setName(stripePaymentDTO.getUsername())
                    .setEmail(stripePaymentDTO.getEmail())
                    .setAddress(CustomerCreateParams.Address.builder()
                            .setLine1(stripePaymentDTO.getStreet())
                            .setState(stripePaymentDTO.getState())
                            .setPostalCode(stripePaymentDTO.getZipcode())
                            .setCountry(stripePaymentDTO.getCountry())
                            .build())
                    .build();
            customer = Customer.create(customerParams);
        }
        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(stripePaymentDTO.getAmount())
                .setCurrency(stripePaymentDTO.getCurrency())
                .setCustomer(customer.getId())
                .setAutomaticPaymentMethods(
                        PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                .setEnabled(true)
                                .build()
                )
                .build();
        PaymentIntent paymentIntent = PaymentIntent.create(params);
        return paymentIntent;
    }
}
