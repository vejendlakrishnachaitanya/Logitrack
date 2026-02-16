
package com.fareye.Logitrack.service.impl;

import com.fareye.Logitrack.entity.Driver;
import com.fareye.Logitrack.entity.Parcel;
import com.fareye.Logitrack.repository.DriverRepository;
import com.fareye.Logitrack.repository.ParcelRepository;
import com.fareye.Logitrack.service.ParcelService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ParcelServiceImpl implements ParcelService {

    private final ParcelRepository parcelRepository;
    private final DriverRepository driverRepository;

    public ParcelServiceImpl(ParcelRepository parcelRepository,
                             DriverRepository driverRepository) {
        this.parcelRepository = parcelRepository;
        this.driverRepository = driverRepository;
    }

    @Override
    public Parcel createParcel(Parcel parcel) {
        return parcelRepository.save(parcel);
    }

    @Override
    public List<Parcel> getAllParcels() {
        return parcelRepository.findAll();
    }

    @Override
    public Parcel assignDriver(Long parcelId, Long driverId) {
        Parcel parcel = parcelRepository.findById(parcelId)
                .orElseThrow(() -> new RuntimeException("Parcel not found"));

        Driver driver = driverRepository.findById(driverId)
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        parcel.setDriver(driver);
        parcel.setStatus("ASSIGNED");
        return parcelRepository.save(parcel);
    }

    @Override
    public List<Parcel> getParcelsByDriver(Long driverId) {
        return parcelRepository.findByDriverId(driverId);
    }

    @Override
    public Parcel updateParcelStatus(Long parcelId, String status) {
        Parcel parcel = parcelRepository.findById(parcelId)
                .orElseThrow(() -> new RuntimeException("Parcel not found"));

        parcel.setStatus(status);
        return parcelRepository.save(parcel);
    }
    @Override
    public void deleteParcel(Long id) {
        parcelRepository.deleteById(id);
    }


}