package com.fareye.Logitrack.controller;

import com.fareye.Logitrack.entity.Parcel;
import com.fareye.Logitrack.service.ParcelService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parcels")
@CrossOrigin("*")
public class ParcelController {

    private final ParcelService parcelService;

    public ParcelController(ParcelService parcelService) {
        this.parcelService = parcelService;
    }

    @PostMapping
    public Parcel createParcel(@RequestBody Parcel parcel) {
        return parcelService.createParcel(parcel);
    }

    @GetMapping
    public List<Parcel> getAllParcels() {
        return parcelService.getAllParcels();
    }

    @PutMapping("/{parcelId}/assign-driver/{driverId}")
    public Parcel assignDriver(@PathVariable Long parcelId,
                               @PathVariable Long driverId) {
        return parcelService.assignDriver(parcelId, driverId);
    }

    // NEW: Get parcels by driver
    @GetMapping("/driver/{driverId}")
    public List<Parcel> getParcelsByDriver(@PathVariable Long driverId) {
        return parcelService.getParcelsByDriver(driverId);
    }

    // NEW: Update parcel status
    @PutMapping("/{parcelId}/status")
    public Parcel updateStatus(@PathVariable Long parcelId,
                               @RequestParam String status) {
        return parcelService.updateParcelStatus(parcelId, status);
    }
    @DeleteMapping("/{id}")
    public String deleteParcel(@PathVariable Long id) {
        parcelService.deleteParcel(id);
        return "Parcel deleted";
    }

}
