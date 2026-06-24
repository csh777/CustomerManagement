$(function() {
	$('#ss').searchbox({  
	    searcher:function(value,name){  
	    	$('#dg').datagrid('reload', {
	    			'name' : name,
	    			'value' : value
            }); 
	    	 $.post('UC/generalSelect', {
	    		 'name' : name,
	    		 'value' : value
             }, function(data) {
                 if (data == 0) {
                	 $.messager.alert('提示', '用户不存在');
                	 $('div.datagrid div.datagrid-toolbar a').eq(0).show();
                 } else if(data == -1){
                	 $.messager.alert('提示', '请选择手机号或微信号选项并输入...');
                     $('div.datagrid div.datagrid-toolbar a').eq(0).hide();
                 }else{
                	 $.messager.alert('提示', '用户已存在');
                     $('div.datagrid div.datagrid-toolbar a').eq(0).hide();
                 };
             });
	    },  
	    menu:'#mm',  
	    prompt:'请输入...',
	});
    var tSearch = $("#search");
    $(".datagrid-toolbar").append(tSearch);
    $('#dg').datagrid({
        rownumbers : true,
        pagination : true,
        fitColumns:true,
        pageList : [ 5, 10, 15, 20 ],
        idField : 'id',
        columns : [ [ {
            field : 'id',
            title : '序号',
            width : 80,
            hidden:'true',
        }, {
            field : 'name',
            name: 'name',
            title : '客户姓名',
            width : 80,
            editor : {
                type : "validatebox",
                options : {
                    required : true,
                    missingMessage:"该项为必填项"
                }
            }
        }, {
            field : 'iphone',
            title : '手机号',
            width : 80,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                    required : true,
                    validType:"iphone",
                    missingMessage:"该项为必填项"
                }
            }
        }, {
            field : 'wxnum',
            title : '微信号',
            width : 80,
            align : 'right',
            editor : {
                type: 'validatebox',
                options: {
                	required : true,
                	validType:"chinese",
                	missingMessage:"该项为必填项"
                }
            }
        }, {
            field : 'address',
            title : '地址',
            width : 80,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                	required : true,
                	missingMessage:"该项为必填项"
                }
            }
        }] ]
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
                            name : '',
                            iphone : '',
                            wxnum: '',
                            address:'',
                        }
                    });
                    $('#dg').datagrid('beginEdit', editBoxing);
                } else {
                    $.messager.alert('警告', '尚有未编辑完成单元，请继续编辑', 'info');
                }

            }
        }, '-', {
            text : '保存',
            iconCls : 'icon-save',
            handler : function() {
            		 $('#dg').datagrid('endEdit', editBoxing);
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
        ],
        onAfterEdit : function(index, row, changes) {
        	var username1 = row.iphone;
        	var password1 = row.wxnum;
        	if(username1==''||username1==null||
        			password1==''||password1==null){
        		$.messager.alert('警告', '手机号和微信号不能为空！');
        	}else{
            if (row.id == undefined) {
                $.post('UC/addCustomer', {
                	name : row.name,
                    iphone : row.iphone,
                    wxnum:row.wxnum,
                    address:row.address,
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
                        $.messager.alert('警告', '请检查用户名是否存在');
                    };
                });
                $('#dg').datagrid('reload');
            }
        	}
        }
    });
    $('div.datagrid div.datagrid-toolbar a').eq(0).hide();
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
                },
                chinese: { 
                    validator: function (value, param) { 
                  	  if(/[\u4E00-\u9FA5]/g.test(value)){ 
                  	        return false; 
                  	    }
                  	  return true;
                    }, 
                    message: '微信号不能包含汉字' 
                   }
                
   });
});

