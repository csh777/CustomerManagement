package com.kq.service;

import java.util.List;

import com.kq.entity.Customer;
import com.kq.entity.UserInf;
import com.kq.utils.MyDataResult;

/**
 * @author ChengShiHong
 * @date 2019-07-31 17:14:54
 */


import java.util.Map;

import javax.annotation.Resource;

import org.springframework.stereotype.Service;


import com.kq.dao.UserMapper;
@Service("UserService")
public class UserServiceImpl implements UserService {
    @Resource
    private UserMapper UserInfMapper; 
    //插入普通管理员
    public void addUser(UserInf UserInf) {
        // TODO Auto-generated method stub
        UserInfMapper.insertUser(UserInf);
    }
  //插入客户信息
    public void addCustomer(Customer Customer) {
        // TODO Auto-generated method stub
        UserInfMapper.insertCustomer(Customer);
    }
    //根据管理员名称搜索管理员信息
    @Override
    public UserInf selectUserById(int id) {
        // TODO Auto-generated method stub
        return UserInfMapper.selectUserById(id);
    }
    //更新管理员信息
    @Override
    public void updateUserById(UserInf UserInf) {
        // TODO Auto-generated method stub
         UserInfMapper.updateUserById(UserInf);
    }
  //更新客户信息
    @Override
    public void updateCustomerById(Customer Customer) {
        // TODO Auto-generated method stub
         UserInfMapper.updateCustomerById(Customer);
    }
    //删除账号
    @Override
    public void deleteUserById(List<Integer> list) {
         UserInfMapper.deleteUserById(list);
        // TODO Auto-generated method stub
        
    }
  //删除账号
    @Override
    public void deleteCustomerById(List<Integer> list) {
         UserInfMapper.deleteCustomerById(list);
        // TODO Auto-generated method stub
        
    }
    //查询记录总数量
    @Override
    public int findUserCount(MyDataResult DataResult) {
        // TODO Auto-generated method stub
        return UserInfMapper.findUserCount(DataResult);
    }
  //查询记录总数量
    @Override
    public int findCustomerCount(MyDataResult DataResult) {
        // TODO Auto-generated method stub
        return UserInfMapper.findCustomerCount(DataResult);
    }
    @Override
    public List<Map<String, Object>> selectAllUser(MyDataResult DataResult) {
        // TODO Auto-generated method stub
        return UserInfMapper.selectAllUsers(DataResult);
    }
    @Override
    public List<Map<String, Object>> selectAllCustomer(MyDataResult DataResult) {
        // TODO Auto-generated method stub
        return UserInfMapper.selectAllCustomer(DataResult);
    }
	@Override
	public int findGeneralSelect(MyDataResult DataResult) {
		// TODO Auto-generated method stub
		return UserInfMapper.findGeneralSelect(DataResult);
	}
	@Override
	public List<Map<String, Object>> generalSelect(String name,String value) {
		// TODO Auto-generated method stub
		return UserInfMapper.generalSelect(name,value);
	}
	@Override
	public UserInf selectUsers(String loginname) {
		// TODO Auto-generated method stub
		return UserInfMapper.selectUsers(loginname);
	}
	@Override
	public List<Map<String, Object>> selectCustomerByCreator(MyDataResult DataResult) {
		// TODO Auto-generated method stub
		return UserInfMapper.selectCustomerByCreator(DataResult);
	}
	@Override
	public int findCustomerCountByCreator(MyDataResult DataResult) {
		// TODO Auto-generated method stub
		return UserInfMapper.findCustomerCountByCreator(DataResult);
	}
	@Override
	public int generalSelectCount(MyDataResult DataResult) {
		// TODO Auto-generated method stub
		return UserInfMapper.generalSelectCount(DataResult);
	}

}
