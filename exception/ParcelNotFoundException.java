package com.fareye.Logitrack.exception;

public class ParcelNotFoundException extends RuntimeException {
    public ParcelNotFoundException(Long id) {
        super("Parcel not found with id: " + id);
    }
}