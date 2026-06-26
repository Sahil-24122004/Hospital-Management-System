package com.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.Service.MedicineService;
import com.doclogin.entity.Medicine;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class MedicineController {

	@Autowired
	MedicineService mserv;
	
	@PostMapping("/insertmedicine")
	public String createmedicine(@RequestBody Medicine m) {
		return mserv.createmedicine(m);
	}
	
	@GetMapping("/findallmedicine")
	public List<Medicine>findallmedicine(){
		return mserv.findallmedicine();
	}
	
	@PutMapping("/updatemedicine")
	public String updatemedicine(@RequestBody Medicine medicine) {
	    return mserv.updatemedicine(medicine.getId(), medicine);
	}
	
	@DeleteMapping("/deletebymid/{id}")
	public String deletebyid(@PathVariable Long id) {
		return mserv.deletebyid(id);
	}
	
}
