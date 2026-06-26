package com.doclogin.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="Meidicine")
public class Medicine {

	 @Id
	 @GeneratedValue(strategy=GenerationType.IDENTITY)
	
	 private Long id;
	 private String drugname;
	 private String stock;
	 
	 
	 public Medicine() {
		super();
	 }


	 public Medicine(Long id, String drugname, String stock) {
		super();
		this.id = id;
		this.drugname = drugname;
		this.stock = stock;
	 }


	 public Long getId() {
		 return id;
	 }


	 public void setId(Long id) {
		 this.id = id;
	 }


	 public String getDrugname() {
		 return drugname;
	 }


	 public void setDrugname(String drugname) {
		 this.drugname = drugname;
	 }


	 public String getStock() {
		 return stock;
	 }


	 public void setStock(String stock) {
		 this.stock = stock;
	 }
	 
	 
	 
	 
	 
}
