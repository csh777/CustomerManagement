$(function() {
	$('#ss').searchbox({  
	    searcher:function(value,name){  
	    	$('#dg').datagrid('reload', {
	    			'name' : name,
	    			'value' : value
            }); 
	    },  
	    menu:'#mm',  
	    prompt:'请输入...',
	});
    var tSearch = $("#search");
    $(".datagrid-toolbar").append(tSearch);
    
    $('#dg').datagrid({
        url : 'UC/showAll',
        rownumbers : true,
        pagination : true,
        fitColumns:true,
        pageList : [ 5, 10, 15, 20 ],
        idField : 'id',
        singleSelect: true,
        columns : [ [ {
            field : 'id',
            title : '序号',
            width : 80,
            hidden:'true',
        }, {
            field : 'loginname',
            name: 'loginname',
            title : '账号',
            width : 80,
            editor : {
                type : "validatebox",
                options : {
                    required : true,
                    validType:"minLength[0]",
                    missingMessage:"账号不能为空",
                    invalidMessage:"长度校验未通过"
                }
            }
        }, {
            field : 'password',
            title : '密码',
            width : 80,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                    required : true,
                    validType:"minLength[0]",
                    missingMessage:"密码不能为空",
                    invalidMessage:"长度校验未通过"
                }
            }
        }, {
            field : 'username',
            title : '姓名',
            width : 80,
            align : 'right',
//            formatter: function(value,row,index){
//                if (row.status==1){
//                    return "正常使用";
//                } else {
//                    return "禁止使用";
//                }
//            },

            editor : {
                type: 'validatebox',
                options: {
//                    panelHeight : 50,
//                    url:'UC/allStatus',
//                    valueField: 'id',
//                    textField: 'name',
//                    editable:true
                	required : false
                }
            }
        }, {
            field : 'sex',
            title : '性别',
            width : 80,
            align : 'right',
            formatter: function(value,row,index){
                if (row.sex==0){
                    return "男";
                } else if(row.sex==1) {
                    return "女";
                }
            },
            editor : {
                type : "combobox",
                options : {
                	panelHeight : 70,
                    data:[{id:'0',name:'男'},{id:'1',name:'女'}],
                    valueField: 'id',
                    textField: 'name',
                    editable:false,
                	required : false
                }
            }
        }, {
            field : 'role',
            title : '角色',
            width : 80,
            align : 'right',
            formatter: function(value,row,index){
                if (row.role==0){
                    return "管理员";
                } else if(row.role==1) {
                    return "普通用户";
                }
            },
            editor : {
                type: 'combobox',
//                type : "validatebox",
                options: {
                    panelHeight : 70,
                    data:[{id:'0',name:'管理员'},{id:'1',name:'普通用户'}],
                    valueField: 'id',
                    textField: 'name',
                    editable:false,
                	required : true
                }
            }
        },
        {
            field : 'iphone',
            title : '电话',
            width : 80,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                	validType:"iphone",
                    required : false
                }
            }
        }] ],
        loadFilter : function(data) {
            var data_ = {
                "rows" : data.attributes.rows,
                "total" : data.obj.totalSize
            };
            return data_;

        },
        onLoadSuccess:function(data){	
        	$(".datagrid-header-row td div span").each(function(i,th){
    			var val = $(th).text();
    			 $(th).html("<label style='font-weight: bolder;color:gray;'>"+val+"</label>");
    		});

        	if (data.total == 0) {
                //添加一个新数据行，第一列的值为你需要的提示信息，然后将其他列合并到第一列来，注意修改colspan参数为你columns配置的总列数
                $(this).datagrid('appendRow', {
                	loginname: '<div style="text-align:center;color:red">没有相关记录！</div>' 
                		}).datagrid('mergeCells', { 
                		index: 0,
                		field: 'loginname',
                		colspan: 6 
                		})
                //隐藏分页导航条，这个需要熟悉datagrid的html结构，直接用jquery操作DOM对象，easyui datagrid没有提供相关方法隐藏导航条
                $(this).closest('div.datagrid-wrap').find('div.datagrid-pager').hide();
            }else {
            	//如果通过调用reload方法重新加载数据有数据时显示出分页导航容器
            	$(this).closest('div.datagrid-wrap').find('div.datagrid-pager').show();
            	}
         }
    });
    var editBoxing = undefined;
    $('#dg').datagrid({
        toolbar : [ {
            text : '新增',
            iconCls : 'icon-add',
            handler : function() {
                if (editBoxing == undefined) {
                    editBoxing = 0;
                    $('#dg').datagrid("insertRow", {
                        index : editBoxing, // 索引从0开始
                        row : {
                            loginname : '',
                            password : '',
                            username: '',
                            sex:'',
                            role:'',
                            iphone:'',
                        }
                    });
                    $('#dg').datagrid('beginEdit', editBoxing);
                } else {
                    $.messager.alert('警告', '尚有未编辑完成单元，请继续编辑', 'info');
                }

            }
        }, '-',{
            text : '修改',
            iconCls : 'icon-edit',
            handler : function() {
            	var row = $('#dg').datagrid('getSelected');
            	editBoxing=$('#dg').datagrid('getRowIndex',row)
            	if (row == undefined){
            		$.messager.alert('警告', '请选择一条记录');
            		return;
            	}else{
            		$('#dg').datagrid('beginEdit', editBoxing);
            	}

            }
        }, '-', {
            text : '保存',
            iconCls : 'icon-save',
            handler : function() {
            		 $('#dg').datagrid('endEdit', editBoxing);
            }
        }, '-', {
            text : '删除',
            iconCls : 'icon-remove',
            handler : function() {
                var array = $('#dg').datagrid('getSelections');
                if (array.length >= 1) {
                    var list = '';
                    for (var i = 0; i < array.length; i++) {
                    	if(i==array.length-1){
                    		list += array[i].id ;
                    	}else{
                    		list += array[i].id+ ",";
                    	}
                    	
                    }
                    $.messager.confirm('提示框', '你确定要删除吗?',function(flag){ 
                    if (flag){
                    $.post('UC/deleteUserById', {
                    	list : list
                    }, function(data) {
                        if (data.success == true) {
                            $('#dg').datagrid('reload');
                            $.messager.show({
                                title : '提示消息',
                                msg : '删除成功',
                                timeout : 3000
                            });
                            //删除后，释放选中状态（很重要！！！）
                            $('#dg').datagrid('clearSelections'); 
                        }
                        $('#dg').datagrid('reload');
                    	});
                      }else{
                    	  //释放选中状态（很重要！！！）
                    	  $('#dg').datagrid('clearSelections');
                      }
                    });
                } else {
                    $.messager.alert('警告', '请选择一条记录');
                }
            }
        }, '-', {
            text : '取消编辑',
            iconCls : 'icon-redo',
            handler : function() {
                if (editBoxing == 0) {
                    $('#dg').datagrid('deleteRow', editBoxing);
                    editBoxing = undefined;
                    $('#dg').datagrid('reload');
                } else {
                    editBoxing = undefined;
                    $('#dg').datagrid('reload');

                }
              //释放选中状态（很重要！！！）
          	  $('#dg').datagrid('clearSelections');
            }
        }, '-', 
//        {
//            text : '查看详细信息',
//            iconCls : 'icon-search',
//            handler : function() {
//                var array = $('#dg').datagrid('getSelections');
//                if(array.length>0){
//                    $('#pc').dialog({    
//                        title: '用户基本信息',    
//                        width: 400,    
//                        height: 250,    
//                        closed: false,    
//                        cache: false,    
//                        content:"<div id='divdiv'></div>",
//                        
//                        modal: true ,
//                    });
//                    var cc=document.createElement("table");
//                    cc.setAttribute("id", "ttt");
//                    document.getElementById("divdiv").appendChild(cc);
//                    $('#ttt').propertygrid({
//                        url : 'UC/selectById',
//                        showGroup : true,
//                        scrollbarSize : 0,
//                        queryParams : {
//                            id : array[0].id,
//                        },
//                        loadFilter : function(data) {
//                            var data_ = {
//                                "rows" :[{"name":"用户名","value":data.obj.username,},{"name":"密码","value":data.obj.password},{"name":"用户ID","value":data.obj.userid},
//                                         {"name":"企业ID","value":data.obj.entid},{"name":"机构ID","value":data.obj.orgid},
//                                         {"name":"部门ID","value":data.obj.deptid}],
//        
//                            };
//                            return data_;
//                          //释放选中状态（很重要！！！）
//                            $('#dg').datagrid('clearSelections');
//                        }
//                      
//                    });
//                }else{
//                    $.messager.alert('警告', '请选择一条记录');
//                }
//                    
//                    
//            }
//        }, '-',
        
//        {
//        	text : "<input id='ss'></input>"
//        },
//        	{
//            text : '查询',
//            iconCls : 'icon-search',
//            handler : function(){
//            	var usernamequery = $("#usernamequery").textbox('getValue');
//            	alert(usernamequery);
//            }
//            	}, 
        ],
        onAfterEdit : function(index, row, changes) {
        	var username1 = row.loginname;
        	var password1 = row.password;
        	if(username1==''||username1==null||
        			password1==''||password1==null){
        		$.messager.alert('警告', '账号或密码不能为空！');
        	}else{
            if (row.id == undefined) {
                $.post('UC/addUser', {
                	loginname : row.loginname,
                    password : row.password,
                    username:row.username,
                    sex:row.sex,
                    role:row.role,
                    iphone:row.iphone,
                }, function(data) {
                    if (data.success == true) {
                        $.messager.show({
                            title : '提示消息',
                            msg : '新增成功',
                            timeout : 3000,
                        });
                        editBoxing = undefined;
                        $('#dg').datagrid('reload');
                    } else {
                    	editBoxing = undefined;
                        $.messager.alert('警告', '该账号已存在');
                    };
                });
                $('#dg').datagrid('reload');
            } else {
                $.post('UC/updataById', {
                    id:row.id,
                    loginname : row.loginname,
                    password : row.password,
                    username:row.username,
                    sex:row.sex,
                    role:row.role,
                    iphone:row.iphone,
                }, function(data) {
                    if (data.success == true) {
                        $.messager.show({
                            title : '提示消息',
                            msg : '修改成功',
                            timeout : 3000
                        });
                        editBoxing = undefined;
                        $('#dg').datagrid('reload');
                    } else {
                        $.messager.alert('警告', '修改失败');
                    }
                      //释放选中状态（很重要！！！）
                	  $('#dg').datagrid('clearSelections');
                });
            }
        	}
        }
//    		双击编辑
        ,onDblClickCell : function(index, field, value) {
            if (editBoxing == undefined) {
                editBoxing = index;
                $('#dg').datagrid('beginEdit', index);
                var ed = $(this).datagrid('getEditor', {
                    index : index,
                    field : field
                });
                $(ed.target).focus();
            } else {
                $('#dg').datagrid('endEdit', editBoxing);
                editBoxing = index;
                $('#dg').datagrid('beginEdit', index);
                var ed = $(this).datagrid('getEditor', {
                    index : index,
                    field : field
                });
                $(ed.target).focus();
            }
        }
    });
 
    $.extend($.fn.validatebox.defaults.rules, {
    	minLength: { 
              validator: function (value, param) { 
            	  return value.length > param[0];
//              return /^[\u0391-\uFFE5\w]+$/.test(value); 
              }, 
              message: '该字段长度必须大于1' 
             },
    	iphone: { 
        validator: function (value, param) { 
      	  if(!(/^1(3|4|5|6|7|8|9)\d{9}$/.test(value))){ 
      	        return false; 
      	    }
      	  return true;
        }, 
        message: '手机号格式不正确' 
       }
   });
    
});

