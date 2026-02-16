package com.fareye.Logitrack.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
public class Parcel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String trackingNumber;
    private String deliveryAddress;
    private String senderName;
    private String receiverName;
    private String receiverPhone;
    private String weight;
    private String status;

    @ManyToOne
    @JoinColumn(name = "driver_id")
    @JsonIgnoreProperties({"parcels"})
    private Driver driver;

    public Parcel() {}

    public Long getId() { return id; }

    public String getTrackingNumber() { return trackingNumber; }
    public void setTrackingNumber(String trackingNumber) {
        this.trackingNumber = trackingNumber;
    }

    public String getDeliveryAddress() { return deliveryAddress; }
    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public String getSenderName() { return senderName; }
    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getReceiverName() { return receiverName; }
    public void setReceiverName(String receiverName) {
        this.receiverName = receiverName;
    }

    public String getReceiverPhone() { return receiverPhone; }
    public void setReceiverPhone(String receiverPhone) {
        this.receiverPhone = receiverPhone;
    }

    public String getWeight() { return weight; }
    public void setWeight(String weight) {
        this.weight = weight;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) {
        this.status = status;
    }

    public Driver getDriver() { return driver; }
    public void setDriver(Driver driver) { this.driver = driver; }
}
