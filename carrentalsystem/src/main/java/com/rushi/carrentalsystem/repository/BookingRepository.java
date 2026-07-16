package com.rushi.carrentalsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rushi.carrentalsystem.entity.Booking;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
}
