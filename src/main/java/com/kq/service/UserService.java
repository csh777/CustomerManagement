package com.kq.service;

import java.util.List;
import java.util.Map;

import com.kq.entity.Customer;
import com.kq.entity.UserInf;
import com.kq.utils.MyDataResult;

/**
 * @author ChengShiHong
 * @date 2019-07-31 17:11:06
 */

public interface UserService {

	public void addUser(UserInf UserInf);
	public void addCustomer(Customer Customer);
	public UserInf selectUserById(int id);
	public void updateUserById(UserInf UserInf);
	public void updateCustomerById(Customer Customer);
	public void deleteUserById(List<Integer> list);
	public void deleteCustomerById(List<Integer> list);
	public int findUserCount(MyDataResult DataResult);
	public int findCustomerCount(MyDataResult DataResult);
	public int findGeneralSelect(MyDataResult DataResult);
	public List<Map<String, Object>> selectAllUser(MyDataResult DataResult);
	public List<Map<String, Object>> selectAllCustomer(MyDataResult DataResult);
	public List<Map<String, Object>> generalSelect(String name,String value);
	public UserInf selectUsers(String loginname);
	public List<Map<String, Object>> selectCustomerByCreator(MyDataResult DataResult);
	public int findCustomerCountByCreator(MyDataResult DataResult);
	public int generalSelectCount(MyDataResult DataResult);
}
