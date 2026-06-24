package com.kq.controller;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import com.kq.entity.UserInf;
import com.kq.service.UserService;

/**
*@author ChengShiHong
*@date 2020-08-04 22:07:01
*/
@Controller
public class MainController {
	
	@Autowired
    @Qualifier("UserService")
    private UserService UserService;
	
	private String user;
	
	@GetMapping("/")
    public String local() {
        return "login";
    }

	@GetMapping("/users")
    public String users(HttpSession session) {
		if(user.equals(session.getAttribute("user"))&&"0".equals(session.getAttribute("role"))) {
			return "users";
		}
        return "error";
    }

	@GetMapping("/customer")
    public String customer(HttpSession session) {
		if(user.equals(session.getAttribute("user"))&&"0".equals(session.getAttribute("role"))) {
			return "customer";
		}
        return "error";
    }
	
    @GetMapping("/login")
    public String login(HttpSession session) {
    	session.removeAttribute("user");
        session.removeAttribute("role");
        session.removeAttribute("msg");
        return "login";
    }

    @GetMapping("/error")
    public String error() {
        return "error";
    }

    @PostMapping("/loginPost")
    public String loginPost(String loginname, String password, HttpSession session,HttpServletRequest request, HttpServletResponse response) {
    	session.removeAttribute("user");
        session.removeAttribute("role");
        session.removeAttribute("msg");
    	UserInf userInf = UserService.selectUsers(loginname);
    	if(userInf!=null) {
        if (!password.equals(userInf.getPassword())||!loginname.equals(userInf.getLoginname())) {
        	request.setAttribute("msg", "用户名或密码错误");
            return "login";
        }
        // 设置session
        session.setAttribute("user", loginname);
        session.setAttribute("role", userInf.getRole());
        user=loginname;
        if("0".equals(userInf.getRole())) {
        	return "customer";
        }
        if("1".equals(userInf.getRole())) {
        	return "general";
        }
        request.setAttribute("msg", "没有角色权限");
        return "login";
        }
    	request.setAttribute("msg", "账号不存在");
        return "login";
    }

    @GetMapping("/logout")
    public String logout(HttpSession session) {
        // 移除session
        session.removeAttribute("user");
        session.removeAttribute("role");
        return "redirect:/login";
    }

}
