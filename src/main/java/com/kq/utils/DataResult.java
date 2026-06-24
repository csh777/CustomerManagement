package com.kq.utils;

/**
 * @author ChengShiHong
 * @date 2019-07-31 17:22:38
 */

public class DataResult {
    /**
     * 记录开始的条数
     */
    private int startLine;
    /**
     * 每页记录数
     */
    private int pageSize = 10;
    /**
     * 当前页
     */
    private int currentPage = 1;
    /**
     * 总记录数
     */
    private int totalSize;
    /**
     * 总页数
     */
    private int totalPage;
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
    
    
    
}
