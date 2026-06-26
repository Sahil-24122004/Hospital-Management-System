package com.Service;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.doclogin.entity.Appoiement;
import com.docloginRepository.AppoiementRepository;

@Service
public class AppoiementService {

	@Autowired
	AppoiementRepository Arepo;
	
	public String createappoiement(Appoiement a) {
		Arepo.save(a);
		a.setStatus("PENDING");
		a.setPayment("Paid");
		return "Appoiement Generated Successfullyy...";
	}
	
	public List<Appoiement>findallappoiement(){
		return Arepo.findAll();
	}
	
	public Appoiement approve(Long id) {
		  Appoiement existing= Arepo.findById(id).get();
		  existing.setStatus("Approved");
		  return Arepo.save(existing);
	}
	
	public List<Appoiement> findbymobilenum(String number) {

	    List<Appoiement> list = Arepo.findBynumber(number);

	    if(list.isEmpty()) {
	    	return new ArrayList<>(); 
	    } 
	     return list;
	}
	
	
	public Appoiement rejected(Long id) {
		 Appoiement  existing= Arepo.findById(id).get();
		 existing.setStatus("Rejected");
		 return Arepo.save(existing);
	}
	
	
	
	
	public String deletebypid(Long id) {
		Appoiement existinghms= Arepo.findById(id).orElse(null);
		if(existinghms==null) {
			return "Record Not Found For Given Id";
		}else {
			Arepo.deleteById(id);
			return "Patient Record Deleted Successfully";
		}
	}
	

	
	
}
