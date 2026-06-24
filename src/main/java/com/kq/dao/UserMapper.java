package com.kq.dao;

/**
 * @author ChengShiHong
 * @date 2019-07-31 16:50:40
 */
import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

import com.kq.entity.Customer;
import com.kq.entity.UserInf;
import com.kq.utils.MyDataResult;

@Mapper
public interface UserMapper {
    //新增用户
    public void insertUser(UserInf userInf) ;
  //新增客户
    public void insertCustomer(Customer Customer) ;
    //根据id准确查询
    public UserInf selectUserById(int id);
    //更新用户信息
    public void updateUserById(UserInf UserInf);
  //更新客户信息
    public void updateCustomerById(Customer Customer);
    //超级管理员可以删除用户
    public void deleteUserById(List<Integer> list);
  //超级管理员可以删除客户
    public void deleteCustomerById(List<Integer> list);
    //查询管理员数量
    public int findUserCount(MyDataResult DataResult);
    //查询客户数量
    public int findCustomerCount(MyDataResult DataResult);
    public int findGeneralSelect(MyDataResult DataResult);
    //查询全部管理员账号
    public List<Map<String, Object>> selectAllUsers(MyDataResult DataResult);
  //查询全部客户账号
    public List<Map<String, Object>> selectAllCustomer(MyDataResult DataResult);
    public List<Map<String, Object>> generalSelect(String name,String value);
    public UserInf selectUsers(String loginname);
    public List<Map<String, Object>> selectCustomerByCreator(MyDataResult DataResult);
    public int findCustomerCountByCreator(MyDataResult DataResult);
    public int generalSelectCount(MyDataResult DataResult);
 
}
