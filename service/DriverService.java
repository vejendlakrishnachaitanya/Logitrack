
package com.fareye.Logitrack.service;

import com.fareye.Logitrack.entity.Driver;
import java.util.List;

public interface DriverService {

    Driver createDriver(Driver driver);

    List<Driver> getAllDrivers();

    void deleteDriver(Long id);
}

