package com.fareye.Logitrack.exception;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ParcelNotFoundException.class)
    public ResponseEntity<String> handleParcel(ParcelNotFoundException ex) {
        return ResponseEntity.status(404).body(ex.getMessage());
    }

    @ExceptionHandler(DriverNotFoundException.class)
    public ResponseEntity<String> handleDriver(DriverNotFoundException ex) {
        return ResponseEntity.status(404).body(ex.getMessage());
    }

    // NEW: Handle all runtime errors like invalid login or duplicate signup
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleRuntime(RuntimeException ex) {
        return ResponseEntity.badRequest().body(ex.getMessage());
    }
}
