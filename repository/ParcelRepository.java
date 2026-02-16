package com.fareye.Logitrack.repository;

import com.fareye.Logitrack.entity.Driver;
import com.fareye.Logitrack.entity.Parcel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ParcelRepository extends JpaRepository<Parcel, Long> {

    List<Parcel> findByDriverId(Long driverId);

}
