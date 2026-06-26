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

import com.Service.AppoiementService;
import com.Service.EmailService;
import com.doclogin.entity.Appoiement;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class AppoiementController {

	 @Autowired
	 AppoiementService aserv;
	 
	 @Autowired
	 EmailService emailservice;
	 

	 @PostMapping("/insertAppoiement")
	 public String createappoiement(@RequestBody Appoiement a) {
		  String result=aserv.createappoiement(a);
		  
		  String msg="<h2 style='color:yeallow;'>Welcome To SiddhiVinayak Hospital</h2>"
		  +"<p>Hello<b> " + a.getName()+"</b>,</p>"
		  +"<p>Your Apointment Has Been <b style='color:blue;'>Booked</b></p>"
		  +"<p><b>Date</b> " +a.getDate()+"</p>"
		  +"<p><b>Time</b> " +a.getTime()+"</p>"
		  +"<br>"
		  +"<p style='color:gray;'>Thank You For Choosing Us</p>";
		  
		  emailservice.sendEmail(a.getEmail(),msg);
		  
		  return result; 
	 }
	 
	 @GetMapping("/findallappoiement")
	 public List<Appoiement>findallappoiement(){
		 return aserv.findallappoiement();
	 }
	 
	 @PutMapping("/approve/{id}")
	 public Appoiement apporove(@PathVariable Long id) {
		 Appoiement app=aserv.approve(id);
		 
		 String msg= "<h2 style='color:green;'>Appointment Approved ✅</h2>" +
			        "<p>Hello <b>" + app.getName() + "</b>,</p>" +
			        "<p>Your appointment has been <b>APPROVED</b>.</p>" +
			        "<p><b>Date:</b> " + app.getDate() + "<br>" +
			        "<b>Time:</b> " + app.getTime() + "</p>" +
			        "<br><p>Thank you!</p>";
		 
		     emailservice.sendEmail(app.getEmail(), msg);
		         
		    return app;
	 }
	 
	 @PutMapping("/rejected/{id}")
	 public Appoiement reejcted(@PathVariable Long id) {
		 
		 Appoiement app=aserv.rejected(id);
		 
		 String msg= "<h2 style='color:red;'>Appointment Rejected ❌</h2>" +
			        "<p>Hello <b>" + app.getName() + "</b>,</p>" +
			        "<p>Your appointment has been <b>REJECTED</b>.</p>" +
			        "<p>Please book another slot.</p>" +
			        "<br><p>Thank you!</p>";
		      emailservice.sendEmail(app.getEmail(), msg);
		      return app;
	 }
	 
	 
	 
	 @DeleteMapping("/deleteappoiementrecord/{id}")
	 public String deletebypid(@PathVariable Long id) {
		return aserv.deletebypid(id);
	 }
	 
	 @GetMapping("/getbymobilenum/{number}")
	 public List<Appoiement> getbymobilenum(@PathVariable String number) {
		    return aserv.findbymobilenum(number);
	 }
	 
}
