package com.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Entity.Pationt;


@Repository
public interface PationtRepository extends JpaRepository<Pationt,Integer>{

}
