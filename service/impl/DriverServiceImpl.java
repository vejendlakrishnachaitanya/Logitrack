package com.fareye.Logitrack.service.impl;

import com.fareye.Logitrack.entity.Driver;
import com.fareye.Logitrack.entity.Parcel;
import com.fareye.Logitrack.repository.DriverRepository;
import com.fareye.Logitrack.repository.ParcelRepository;
import com.fareye.Logitrack.service.DriverService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;
    private final ParcelRepository parcelRepository;

    public DriverServiceImpl(DriverRepository driverRepository,
                             ParcelRepository parcelRepository) {
        this.driverRepository = driverRepository;
        this.parcelRepository = parcelRepository;
    }

    @Override
    public Driver createDriver(Driver driver) {
        return driverRepository.save(driver);
    }

    @Override
    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    @Override
    public void deleteDriver(Long driverId) {
        Driver driver = driverRepository.findById(driverId)
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        // Unassign parcels
        List<Parcel> parcels = parcelRepository.findByDriverId(driverId);
        for (Parcel parcel : parcels) {
            parcel.setDriver(null);
            parcelRepository.save(parcel);
        }

        // Delete driver
        driverRepository.delete(driver);
    }
}