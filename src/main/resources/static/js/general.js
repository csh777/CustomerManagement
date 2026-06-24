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
                	 $.messager.alert('提示', '客户不存在');
                	 $('div.datagrid div.datagrid-toolbar a').eq(1).hide();
                 } else if(data == -1){
                	 $.messager.alert('提示', '请选择手机号或微信号选项并输入...');
                     $('div.datagrid div.datagrid-toolbar a').eq(1).show();
                 }else if(data == 1){
                	 $('div.datagrid div.datagrid-toolbar a').eq(1).show();
                 }else if(data == 2){
                	 $('div.datagrid div.datagrid-toolbar a').eq(1).hide();
                 };
             });
	    },  
	    menu:'#mm',  
	    prompt:'请输入...',
	});
    var tSearch = $("#search");
    $(".datagrid-toolbar").append(tSearch);
    
    $('#dg').datagrid({
    	url : "UC/showCustomerByCreator",
        rownumbers : true,
        pagination : true,
        fitColumns:true,
        pageList : [ 5, 10, 15, 20 ],
        idField : 'id',
        singleSelect: true,
        columns : [ [ {
            field : 'id',
            title : '序号',
            width : 50,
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
            width : 60,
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
            width : 120,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                	required : true,
                	missingMessage:"该项为必填项"
                }
            }
        }, {
            field : 'creator',
            title : '归属员工',
            width : 80,
            align : 'right',
            editor : {
                type : "validatebox",
                options : {
                	editable:false
                }
            }
        }, {
            field : 'area',
            title : '养殖面积',
            width : 50,
            align : 'right',
//            formatter: function(value,row,index){
//                if (row.area=='10亩以内'){
//                    return "10亩以内";
//                } else if(row.area=='30亩以内') {
//                    return "30亩以内";
//                }else if(row.area=='50亩以内') {
//                    return "50亩以内";
//                }else if(row.area=='100亩以内') {
//                    return "100亩以内";
//                }else if(row.area=='100亩以上') {
//                    return "100亩以上";
//                }
//            },
            editor : {
            	type: 'combobox',
//              type : "validatebox",
              options: {
                  panelHeight : 290,
                  data:[{id:'1-5',name:'1-5'},
                	  	{id:'5-10',name:'5-10'},
                  	  	{id:'10-15',name:'10-15'},
                  	  	{id:'15-30',name:'15-30'},
                  	  	{id:'30-50',name:'30-50'},
                  	  	{id:'50-80',name:'50-80'},
                  	  	{id:'80-150',name:'80-150'},
                  	  	{id:'150-300',name:'150-300'},
                  	    {id:'300以上',name:'300以上'}],
                  valueField: 'id',
                  textField: 'name',
                  editable:false,
              	required : false
                }
            }
        }, {
            field : 'breed',
            title : '养殖品种',
            width : 120,
            align : 'right',
            editor : {
                type : "combobox",
                options: {
                    panelHeight : 600,
                    data:[{id:'其他',name:'其他'},
                  	  	{id:'南美白对虾',name:'南美白对虾'},
                  	  	{id:'大闸蟹',name:'大闸蟹'},
                  	  	{id:'小龙虾',name:'小龙虾'},
                  	  	{id:'黄颡鱼',name:'黄颡鱼'},
                  	  	{id:'青蛙',name:'青蛙'},
                  	  	{id:'牛蛙',name:'牛蛙'},
                  	  	{id:'加州鲈',name:'加州鲈'},
                  	  	{id:'水蛭',name:'水蛭'},
                  	  	{id:'泥鳅',name:'泥鳅'},
                  	  	{id:'生鱼',name:'生鱼'},
                  	  	{id:'鳜鱼',name:'鳜鱼'},
                  	  	{id:'斑点叉尾鮰',name:'斑点叉尾鮰'},
                  	  	{id:'罗非鱼',name:'罗非鱼'},
                  	  	{id:'四大家鱼',name:'四大家鱼'},
                  	  	{id:'鲫鱼',name:'鲫鱼'},
                  	  	{id:'鲤鱼',name:'鲤鱼'},
                  	  	{id:'海参',name:'海参'},
                  	  	{id:'斑节对虾',name:'斑节对虾'},
                  	  	{id:'笋壳鱼',name:'笋壳鱼'},
                  	  	{id:'甲鱼',name:'甲鱼'},
                  	  	{id:'团头鲂',name:'团头鲂'},
                  	  	{id:'长吻鮠',name:'长吻鮠'},
                  	  	{id:'南方大口鲶',name:'南方大口鲶'},
                  	  	{id:'鲶鱼',name:'鲶鱼'},
                  	  	{id:'鳗鱼',name:'鳗鱼'},
                  	  	{id:'黄鳝',name:'黄鳝'},
                  	  	{id:'金草鱼',name:'金草鱼'},
                  	  	{id:'脆肉鲩',name:'脆肉鲩'},
                  	  	{id:'鲟鱼',name:'鲟鱼'},
                  	  	{id:'虹鳟鱼',name:'虹鳟鱼'},
                  	  	{id:'多宝鱼',name:'多宝鱼'},
                  	  	{id:'河豚',name:'河豚'},
                  	  	{id:'小黄鱼',name:'小黄鱼'},
                  	  	{id:'乌龟',name:'乌龟'},
                  	  	{id:'巴西龟',name:'巴西龟'},
                  	  	{id:'鳄龟',name:'鳄龟'},
                  	  	{id:'大鲵',name:'大鲵'},
                  	  	{id:'观赏鱼类',name:'观赏鱼类'}],
                    valueField: 'id',
                    textField: 'name',
                    editable:false,
                    multiple:true,
                	required : true
                	,formatter: function (row) {
                        var opts = $(this).combobox('options');
                        return '<input type="checkbox" class="combobox-checkbox" id='+row.domId+'>' + row[opts.textField]
                    },
                    onLoadSuccess: function () {  //下拉框数据加载成功调用
                        var opts = $(this).combobox('options');
                        var target = this;
                        var values = $(target).combobox('getValues');//获取选中的值的values
                        $.map(values, function (value) {
                            var el = opts.finder.getEl(target, value);
                            el.find('input.combobox-checkbox')._propAttr('checked', true);
                        });
                    },
                    onSelect: function (row) { //选中一个选项时调用
                        var opts = $(this).combobox('options');
                        //获取选中的值的values
//                        $(this).val($(this).combobox('getValues'));
             
                        //设置选中值所对应的复选框为选中状态
                        var el = opts.finder.getEl(this, row[opts.valueField]);
                        el.find('input.combobox-checkbox')._propAttr('checked', true);
                    },
                    onUnselect: function (row) {
                        //不选中一个选项时调用
                        var opts = $(this).combobox('options');
                        //获取选中的值的values
//                        $(this).val($(this).combobox('getValues'));
             
                        var el = opts.finder.getEl(this, row[opts.valueField]);
                        el.find('input.combobox-checkbox')._propAttr('checked', false);
                    }

                  }
            }
        }, {
            field : 'is_ask',
            title : '是否询价',
            color:'red',
            width : 50,
            align : 'right', 
//            formatter: function(value,row,index){
//                if (row.role==0){
//                    return "是";
//                } else if(row.role==1) {
//                    return "否";
//                }
//            },
            editor : {
              type: 'combobox',
              options: {
                  panelHeight : 70,
                  data:[{id:'是',name:'是'},{id:'否',name:'否'}],
                  valueField: 'id',
                  textField: 'name',
                  editable:false,
              	required : true
                }
            }
        }, {
            field : 'create_time',
            title : '创建日期',
            width : 90,
            align : 'right',
            editor : {
                type : "datetimebox",
                options : {
                    required : true,
                    missingMessage:"该项为必填项"
                }
            }
        }, {
            field : 'last_time',
            title : '最后成交日期',
            width : 60,
            align : 'right',
            editor : {
                type : "datebox",
                options : {
                    required : false
                }
            }
        }
        ] ],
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
                	name: '<div style="text-align:center;color:red">没有相关客户记录！</div>' 
                		}).datagrid('mergeCells', { 
                		index: 0,
                		field: 'name',
                		colspan: 10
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
                            name : '',
                            iphone : '',
                            wxnum: '',
                            address:'',
                            creator:$('#login_user').html(),
                            area:'',
                            breed:'',
                            is_ask:'',
                            create_time:'',
                            last_time:'',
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
        },'-', {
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
                    creator:row.creator,
                    area:row.area,
                    breed:row.breed,
                    is_ask:row.is_ask,
                    create_time:row.create_time,
                    last_time:row.last_time,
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
            }else {
                $.post('UC/updateCustomerByIdGeneral', {
                    id:row.id,
                    name : row.name,
                    iphone : row.iphone,
                    wxnum:row.wxnum,
                    address:row.address,
                    creator:row.creator,
                    area:row.area,
                    breed:row.breed,
                    is_ask:row.is_ask,
                    create_time:row.create_time,
                    last_time:row.last_time,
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
                        $.messager.alert('警告', data.msg);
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
//    $('div.datagrid div.datagrid-toolbar a').eq(0).hide();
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

