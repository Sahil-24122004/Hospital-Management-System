package com.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Entity.Pationt;
import com.Repository.PationtRepository;

@Service
public class PationtService {

	 @Autowired
	 PationtRepository prepo;
	 
	 public String createpationt(Pationt p) {
		    prepo.save(p);
		    return "Pationt Added Successfully";
		}
	 
	 public List<Pationt>findallpationt(){
		return prepo.findAll();
		
	 }
	 
	 public String deletebyid(Integer id) {
		  Pationt  existingid= prepo.findById(id).orElse(null);
		  if(existingid==null) {
			  return "id not found";
		  }else {
			  prepo.deleteById(id);
			  return "Patient Deleted Successzfullyyy";
		  }
	 }
	 
	 
	 public Pationt findbyid(Integer id) {
		    return prepo.findById(id).orElse(null);
		}
	 
	 
	
	 
	 public String updatepatient(Integer id, Pationt newpatient) {
		     Pationt existingpatient=  prepo.findById(id).orElse(null);
		     if(existingpatient==null) {
		    	 return "No Record Found For Given Id";
		     }
		     
		     if(newpatient.getName()==null && newpatient.getAge()==null &&
		    		 newpatient.getBlood()==null && newpatient.getPrescription()==null && newpatient.getDose()==null 
		    		  && newpatient.getUrgency()==null) {
		    	 return "No Record Found For The Updation...";
		     }
		     
		     if(newpatient.getName()!=null) {
		    	 existingpatient.setName(newpatient.getName());
		     }
		     
		     if(newpatient.getAge()!=null) {
		    	 existingpatient.setAge(newpatient.getAge());
		     }
		     
		     if(newpatient.getBlood()!=null) {
		    	 existingpatient.setBlood(newpatient.getBlood());
		     }
		     
		     if(newpatient.getPrescription()!=null) {
		    	 existingpatient.setPrescription(newpatient.getPrescription());
		     }
		     
		     if(newpatient.getDose()!=null) {
		    	 existingpatient.setDose(newpatient.getDose());
		     }
		     
//		     if(newpatient.getFees()!=0) {
//		    	 existingpatient.setFees(newpatient.getFees());
//		     }
		     
		     if(newpatient.getUrgency()!=null) {
		    	 existingpatient.setUrgency(newpatient.getUrgency());
		     }
		     
		     prepo.save(existingpatient);
		    	 return "Patient Record Updated Sucessfully...";
		     
	 }
	 
}
