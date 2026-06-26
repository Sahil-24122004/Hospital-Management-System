package com.doclogin.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="Appoiement")
public class Appoiement {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	
 
	private Long id;
	@Column(name="Name")
	private String name;
	@Column(name="Age")
	private String age;
	@Column(name="Symptoms")
	private String symptoms;
	@Column(name="Number")
	private String number;
	@Column(name="Email")
	private String email;
	@Column(name="Date")
	private String date;
	@Column(name="Time")
	private String time;
	@Column(name="Payment status")
	private String payment;
	@Column(name="Status")
	private String  status;
	
	public Appoiement() {
		super();
	}

	public Appoiement(Long id, String name, String age, String symptoms, String number, String email, String date,
			String time, String payment, String status) {
		super();
		this.id = id;
		this.name = name;
		this.age = age;
		this.symptoms = symptoms;
		this.number = number;
		this.email = email;
		this.date = date;
		this.time = time;
		this.payment = payment;
		this.status = status;
	}



	public Long getId() {
		return id;
	}

	public void setId(Long id) {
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

	public String getSymptoms() {
		return symptoms;
	}

	public void setSymptoms(String symptoms) {
		this.symptoms = symptoms;
	}

	public String getNumber() {
		return number;
	}

	public void setNumber(String number) {
		this.number = number;
	}



	public String getDate() {
		return date;
	}



	public void setDate(String date) {
		this.date = date;
	}



	public String getPayment() {
		return payment;
	}



	public void setPayment(String payment) {
		this.payment = payment;
	}



	public String getStatus() {
		return status;
	}



	public void setStatus(String status) {
		this.status = status;
	}


	public String getTime() {
		return time;
	}


	public void setTime(String time) {
		this.time = time;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}
	
	
	
	
	
	
}
