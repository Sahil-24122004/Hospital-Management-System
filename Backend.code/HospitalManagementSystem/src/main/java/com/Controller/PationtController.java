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

import com.Entity.Pationt;
import com.Service.PationtService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PationtController {

	 @Autowired
	  PationtService pserv;
	 
	 @PostMapping("/insertpationt")
	 public String createpationt(@RequestBody Pationt p) {
	     return pserv.createpationt(p);
	 }
	 
	 @GetMapping("/findallpationt")
	 public List<Pationt>findallpationt(){
		 return pserv.findallpationt();
	 }
	 
	 @DeleteMapping("/deletebyid/{id}")
	 public String deletebyid(@PathVariable Integer id) {
		return pserv.deletebyid(id);
	 }
	 
	 
	 @PutMapping("/updatePatient")
	 public String updatePatient(@RequestBody Pationt patient) {
	     return pserv.updatepatient(patient.getId(), patient);
	 }
	 
	 @GetMapping("/findbyid/{id}")
	 public Pationt findbyid(@PathVariable Integer id) {
	     return pserv.findbyid(id);
	 }
	 
}
