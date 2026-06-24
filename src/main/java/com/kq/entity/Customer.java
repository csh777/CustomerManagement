package com.kq.entity;


/**
*@author ChengShiHong
*@date 2020-08-05 17:03:28
*/

public class Customer {

	private int id;
	private String name;
	private String iphone;
	private String wxnum;
	private String address;
	private String creator;
	private String area;
	private String breed;
	private String is_ask;
	private String create_time;
	private String last_time;
	
	
	public String getCreator() {
		return creator;
	}
	public void setCreator(String creator) {
		this.creator = creator;
	}
	public String getArea() {
		return area;
	}
	public void setArea(String area) {
		this.area = area;
	}
	public String getBreed() {
		return breed;
	}
	public void setBreed(String breed) {
		this.breed = breed;
	}
	public String getIs_ask() {
		return is_ask;
	}
	public void setIs_ask(String is_ask) {
		this.is_ask = is_ask;
	}
	
	public String getCreate_time() {
		return create_time;
	}
	public void setCreate_time(String create_time) {
		this.create_time = create_time;
	}
	public String getLast_time() {
		return last_time;
	}
	public void setLast_time(String last_time) {
		this.last_time = last_time;
	}
	public int getId() {
		return id;
	}
	public void setId(int id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getIphone() {
		return iphone;
	}
	public void setIphone(String iphone) {
		this.iphone = iphone;
	}
	public String getWxnum() {
		return wxnum;
	}
	public void setWxnum(String wxnum) {
		this.wxnum = wxnum;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	
}
