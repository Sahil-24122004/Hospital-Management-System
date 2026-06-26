package com.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.doclogin.entity.Medicine;
import com.docloginRepository.MedicineRepository;

@Service
public class MedicineService {
   
	@Autowired
	MedicineRepository mrepo;
	
	public String createmedicine(Medicine m) {
		mrepo.save(m);
		return "Medicine Addedd Successfully";
	}
	
	public List<Medicine>findallmedicine(){
		return mrepo.findAll();
	}
	
	public String deletebyid(Long id) {
		 Medicine existingmedicine= mrepo.findById(id).orElse(null);
		 if(existingmedicine==null) {
			 return "No Record Provided For Given Id";
		 }else {
			 mrepo.deleteById(id);
			 return "Medicine Record Deleted Sucessfullyy";
		 }
		 
		 
	}
	
	
	public String updatemedicine(Long id, Medicine newmedicine) {
		 Medicine existingmedicine= mrepo.findById(id).orElse(null);
		 if(existingmedicine==null) {
			 return "No Record Provided For Given Id";
		 }
		 
		 if(newmedicine.getDrugname()==null && newmedicine.getStock()==null) {
			 return "No Data Provided For Medicine Updation";
		 }
		 
		 if(newmedicine.getDrugname()!=null) {
			 existingmedicine.setDrugname(newmedicine.getDrugname());
		 }
		 
		 if(newmedicine.getStock()!=null) {
			 existingmedicine.setStock(newmedicine.getStock());
		 }
		 
		 mrepo.save(existingmedicine);
		 return "Medicine Data Updated Sucessfullyyy...";
	}
	
	
	
	
	
	
	
}
