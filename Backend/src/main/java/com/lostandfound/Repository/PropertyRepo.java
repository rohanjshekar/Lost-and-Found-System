package com.lostandfound.Repository;

import com.lostandfound.Entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PropertyRepo extends JpaRepository<Property,Integer> {
}
