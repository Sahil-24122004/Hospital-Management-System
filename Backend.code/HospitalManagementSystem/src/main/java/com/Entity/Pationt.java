package com.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="Pationt")
public class Pationt {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	 
	 @Column(name="id")
	 private Integer id;
	 @Column(name="first_name")
	 private String name;
	 @Column(name="age")
	 private String age;
	 @Column(name="blood_group")
	 private String blood;
	 @Column(name="prescription")
	 private String prescription;
	 @Column(name="dose")
	 private String dose;
//	 @Column(name="fees")
//	 private int fees;
	 @Column(name="urgency")
	 private String urgency;
	 
	 
	 public Pationt() {
		super();
	 }


	 public Pationt(Integer id, String name, String age, String blood, String prescription, String dose, 
			String urgency) {
		super();
		this.id = id;
		this.name = name;
		this.age = age;
		this.blood = blood;
		this.prescription = prescription;
		this.dose = dose;
//		this.fees = fees;
		this.urgency = urgency;
	 }


	 public Integer getId() {
		 return id;
	 }


	 public void setId(Integer id) {
		 this.id = id;
	 }


	 public String getName() {
		 return name;
	 }


	 public void setName(String name) {
		 this.name = name;
	 }


	 public String getAge() {
		 return age;
	 }


	 public void setAge(String age) {
		 this.age = age;
	 }


	 public String getBlood() {
		 return blood;
	 }


	 public void setBlood(String blood) {
		 this.blood = blood;
	 }


	 public String getPrescription() {
		 return prescription;
	 }


	 public void setPrescription(String prescription) {
		 this.prescription = prescription;
	 }


	 public String getDose() {
		 return dose;
	 }


	 public void setDose(String dose) {
		 this.dose = dose;
	 }


//	 public int getFees() {
//		 return fees;
//	 }
//
//
//	 public void setFees(int fees) {
//		 this.fees = fees;
//	 }


	 public String getUrgency() {
		 return urgency;
	 }


	 public void setUrgency(String urgency) {
		 this.urgency = urgency;
	 }

	
	 
	 
	 
	  
}
