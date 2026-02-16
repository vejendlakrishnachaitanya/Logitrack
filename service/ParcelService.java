package com.fareye.Logitrack.service;

import com.fareye.Logitrack.entity.Parcel;
import java.util.List;

public interface ParcelService {

    Parcel createParcel(Parcel parcel);

    List<Parcel> getAllParcels();

    Parcel assignDriver(Long parcelId, Long driverId);

    List<Parcel> getParcelsByDriver(Long driverId);

    Parcel updateParcelStatus(Long parcelId, String status);

    void deleteParcel(Long id);
}