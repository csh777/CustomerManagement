package com.kq.utils;

/**
 * @author ChengShiHong
 * @date 2019-07-31 17:20:09
 */

public class MyDataResult {
    /**
     * 记录开始的条数
     */
    private int startLine;
    /**
     * 每页记录数
     */
    private int pageSize;
    /**
     * 当前页
     */
    private int currentPage;
    /**
     * 总记录数
     */
    private int totalSize;
    /**
     * 总页数
     */
    private int totalPage;
    /**
     * 查询条件
     */
    private String name;
    /**
     * 查询条件值
     */
    private String value;
    /**
     * 当前登录人
     */
    private String login_name;
    

    public String getLogin_name() {
		return login_name;
	}

	public void setLogin_name(String login_name) {
		this.login_name = login_name;
	}

	public MyDataResult() {
        super();
        // TODO Auto-generated constructor stub
    }

    public MyDataResult(int currentPage,int pageSize,String name,String value,String login_name) {
        super();
        this.pageSize = pageSize;
        this.currentPage = currentPage;
        this.name = name;
        this.value = value;
        this.startLine = (this.currentPage - 1) * pageSize;
        this.login_name = login_name;
    }

    public int getStartLine() {
        return startLine;
    }

    public void setStartLine(int startLine) {
        this.startLine = startLine;
    }

    public int getPageSize() {
        return pageSize;
    }

    public void setPageSize(int pageSize) {
        this.pageSize = pageSize;
    }

    public int getCurrentPage() {
        return currentPage;
    }

    public void setCurrentPage(int currentPage) {
        this.currentPage = currentPage;
    }

    public int getTotalSize() {
        return totalSize;
    }

    public void setTotalSize(int totalSize) {
        this.totalSize = totalSize;
    }

    public int getTotalPage() {
        return totalPage;
    }

    public void setTotalPage(int totalPage) {
        this.totalPage = totalPage;
    }

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getValue() {
		return value;
	}

	public void setValue(String value) {
		this.value = value;
	}

}
