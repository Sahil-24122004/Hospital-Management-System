package com.docloginRepository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


import com.doclogin.entity.Appoiement;

@Repository
public interface AppoiementRepository extends JpaRepository<Appoiement,Long>{
   
	 public List<Appoiement>findBynumber(String number);

}
