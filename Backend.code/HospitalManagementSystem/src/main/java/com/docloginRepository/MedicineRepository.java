package com.docloginRepository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.doclogin.entity.Medicine;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine,Long>{

}
