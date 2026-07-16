package com.rushi.carrentalsystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.rushi.carrentalsystem.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

}