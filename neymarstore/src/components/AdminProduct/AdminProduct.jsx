import React from 'react'
import { WrapperHeader, WrapperUploadFile } from './style'
import { DeleteOutlined, EditOutlined, FolderAddOutlined } from '@ant-design/icons'
import { Button , Form } from 'antd'
import TableComponent from '../TableComponent/TableComponent'
import InputComponent from '../InputComponent/InputComponent'
import { getBase64 } from '../../utils'
import * as ProductService from "../../services/ProductService";
import { useMutationHooks} from "../../hooks/useMutationHook"; 
import Loading from '../LoadingComponents/Loading'
import { useEffect } from 'react'
import * as message from '../../components/Message/Message';
import { useQuery } from '@tanstack/react-query'
import DrawerComponent from '../DrawerComponent/DrawerComponent'
import { useSelector } from 'react-redux'
import ModalComponent from '../ModalComponent/ModalComponent'

const AdminProduct = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [rowSelected, setRowSelected] = React.useState('');
  const [isOpenDrawer, setIsOpenDrawer] = React.useState(false);
  const [isPendingUpdate, setIsPendingUpdate] = React.useState(false);
  const [isModalOpenDelete, setIsModalOpenDelete] = React.useState(false);
  const user = useSelector((state) => state?.user);
  const [stateProduct, setStateProduct] = React.useState({
    name: '',
    type: '',
    countInStock: '', 
    price: '',
    rating: '',
    description: '',
    image : '',
  });
  const [stateProductDetails, setStateProductDetails] = React.useState({
    name: '',
    type: '',
    countInStock: '', 
    price: '',
    rating: '',
    description: '',
    image : '',
  });
  const [form] = Form.useForm();

  const mutation = useMutationHooks((data) => {
      const { name, type, countInStock, price, rating, description, image } = data;
      return ProductService.createProduct({ name, type, countInStock, price, rating, description, image });
    });
  const mutationUpdate = useMutationHooks((data) => {
      const { 
        id, 
        token,
        ...rests} = data;
      return ProductService.updateProduct(
        id, 
        token, 
        {...rests}
      );
    });

    const mutationDeleted = useMutationHooks((data) => {
      const { 
        id, 
        token, } = data;
      return ProductService.deleteProduct(
        id, 
        token
      );
    });

  const getAllProducts =  async () => {
    const res = await ProductService.getAllProduct();
    return res
  }
  const fetchGetDetailsProduct = async (rowSelected) => {
  const res = await ProductService.getDetailsProduct(rowSelected)
  if (res?.data) {
    setStateProductDetails({
      name: res?.data?.name,
      price: res?.data?.price,
      description: res?.data?.description,
      rating: res?.data?.rating,
      image: res?.data?.image,
      type: res?.data?.type,
      countInStock: res?.data?.countInStock
    })
  }
  setIsPendingUpdate(false);
}
  useEffect(() => {
    form.setFieldsValue(stateProductDetails)
  }, [form, stateProductDetails])

  useEffect(() => {
    if (rowSelected) {
      setIsPendingUpdate(true);
      fetchGetDetailsProduct(rowSelected)
    }
  }, [rowSelected])

  const handleDetailsProduct = () => {
    // if (rowSelected) {
    //   setIsPendingUpdate(true);
    //   fetchGetDetailsProduct(rowSelected);
    // }
    setIsOpenDrawer(true);
  }
  const { data, isPending, isSuccess, isError } = mutation;
  const { data: dataUpdated, isPending: isPendingUpdated, isSuccess: isSuccessUpdated, isError: isErrorUpdated } = mutationUpdate;
  const { data: dataDeleted, isPending: isPendingDeleted, isSuccess: isSuccessDeleted, isError: isErrorDeleted } = mutationDeleted;
  
  const queryProduct = useQuery ({queryKey: ['products'], queryFn: getAllProducts});
  const { data: products, isLoading: isLoadingProducts } = queryProduct;
  const renderAction = () => {
    return (
      <div>
        <DeleteOutlined style={{ color:'red' , fontSize:'25px', cursor:'pointer'}} onClick={() => setIsModalOpenDelete(true)}/>
        <EditOutlined style={{ color:'green' , fontSize:'25px', cursor:'pointer'}} onClick={handleDetailsProduct}/>
      </div>
    )
  } 
   const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      render: text => <a>{text}</a>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
    },
    {
      title: 'Type',
      dataIndex: 'type',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      render: renderAction
    },
  ];

  const dataTable = products?.data?.length && products?.data?.map((product) => {
    return {...product, key: product._id}
  });
  
  useEffect(() => {
    if (isSuccessUpdated && dataUpdated?.status === 'OK') {
      message.success('Sửa sản phẩm thành công');
      handleCloseDrawer()
  } else if (isErrorUpdated) {
      message.error('Sửa sản phẩm thất bại');
  }
  }, [isSuccessUpdated, isErrorUpdated, dataUpdated]);

  useEffect(() => {
    if (isSuccessDeleted && dataDeleted?.status === 'OK') {
      message.success('Xóa sản phẩm thành công');
      handleCancelDelete()
  } else if (isErrorDeleted) {
      message.error('Xóa sản phẩm thất bại');
  }
  }, [isSuccessDeleted]);

  const handleCloseDrawer = () => {
    setIsOpenDrawer(false);
    setStateProductDetails({
      name: '',
      type: '',
      countInStock: '',
      price: '',
      rating: '',
      description: '',
      image : '',
    });
    form.resetFields();
  };

  const handleCancelDelete = () => {
    setIsModalOpenDelete(false);
  }

  const handleDeleteProduct = () => {
    mutationDeleted.mutate({id : rowSelected, token: user?.access_token},{
      onSettled: () => {
        queryProduct.refetch();
      }
    })
  }


  const handleCancel = () => {
    setIsModalOpen(false);
    setStateProduct({
      name: '',
      type: '',
      countInStock: '',
      price: '',
      rating: '',
      description: '',
      image : '',
    });
    form.resetFields();
  };
  
  const onFinish = () => {
    mutation.mutate(stateProduct,
      {
        onSettled: () => {
          queryProduct.refetch();
        } 
      });
  }
  const handleOnChange = (e) => {
    setStateProduct({
      ...stateProduct,
      [e.target.name]: e.target.value
    })
  }
  const handleOnChangeDetails = (e) => {
    setStateProductDetails({
      ...stateProductDetails,
      [e.target.name]: e.target.value
    })  
  }
  const handleOnchangeAvatar = async ({fileList}) => {
      const file = fileList[0];
       if (!file.url && !file.preview) {
        file.preview = await getBase64(file.originFileObj );
      }
      setStateProduct({
        ...stateProduct,
        image: file.preview
      })
      //
    };
    const handleOnchangeAvatarDetails = async ({fileList}) => {
      const file = fileList[0];
       if (!file.url && !file.preview) {
        file.preview = await getBase64(file.originFileObj );
      }
      setStateProductDetails({
        ...stateProductDetails,
        image: file.preview
      })
      //
    };
    const onUpdateProduct = async () => {
      mutationUpdate.mutate({
        id: rowSelected,
        token: user?.access_token,
        ...stateProductDetails
      }, 
      {
        onSettled: () => {
          queryProduct.refetch();
        } 
      });
    }
  return (
    <div>
    <WrapperHeader>Quản Lý Sản Phẩm</WrapperHeader>
      <div style={{ marginTop:'10px'}}>
        <Button style={{height:'150px', width:'150px', borderRadius:'6px', borderStyle:'dashed'  }} 
          onClick={() => setIsModalOpen(true)}>
          <FolderAddOutlined style={{fontSize:'22px'}}/>
        </Button>
      </div>
      <div style={{ marginTop:'20px'}}>
        <TableComponent columns={columns} isLoading={isLoadingProducts} data={dataTable}  
        onRow={(record, rowIndex) => {
        return {
        onClick: (event) => {
          setRowSelected(record._id);
        }, // click row
      };
  }} />
      </div>
      <ModalComponent title="Tạo mới sản phẩm" open={isModalOpen} onCancel={handleCancel} footer={null}>
      <Loading isLoading={isPending}>
        <Form
        name="basic"
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 18 }}
        style={{ maxWidth: 600 }}
        onFinish={onFinish}
        autoComplete="on"
        form={form}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please input your name!' }]}
        >
          <InputComponent value = {stateProduct.name} onChange={handleOnChange} name="name"/>
        </Form.Item>

        <Form.Item
          label="Type"
          name="type"
          rules={[{ required: true, message: 'Please input your type!' }]}
        >
          <InputComponent value = {stateProduct.type} onChange={handleOnChange} name="type" />
        </Form.Item>

        <Form.Item
          label="Count InStock"
          name="countInStock"
          rules={[{ required: true, message: 'Please input your count inStock!' }]}
        >
          <InputComponent value = {stateProduct.countInStock} onChange={handleOnChange} name="countInStock"/>
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: 'Please input your price!' }]}
        >
          <InputComponent value = {stateProduct.price} onChange={handleOnChange} name="price" />
        </Form.Item>

        <Form.Item
          label="Rating"
          name="rating"
          rules={[{ required: true, message: 'Please input your rating!' }]}
        >
          <InputComponent value = {stateProduct.rating} onChange={handleOnChange} name="rating"/>
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please input your description!' }]}
        >
          <InputComponent value = {stateProduct.description} onChange={handleOnChange} name="description"/>
        </Form.Item>
        <Form.Item
          label="Image"
          name="image"
          rules={[{ required: true, message: 'Please input your image!' }]}
        >
        <WrapperUploadFile onChange={handleOnchangeAvatar} maxCount={1} >
          <Button >Select File</Button>
          { stateProduct.image && (
              <img src={stateProduct.image} style={{
                height: "60px",
                width: "60px",
                borderRadius: "50%",
                objectFit: "cover",
                marginLeft: '10px'
              }} alt="avatar"/>
            )}
        </WrapperUploadFile>
        </Form.Item>
        <Form.Item  wrapperCol={{ offset:20 , span:16}}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
        </Form>
      </Loading>
      </ModalComponent>
      <DrawerComponent title = 'Chi tiết sản phẩm' isOpen={isOpenDrawer} onClose={() => setIsOpenDrawer(false)} width="50%" >
      <Loading isLoading={isPendingUpdate || isPendingUpdated}>
        <Form
        name="basic"
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 18 }}  
        style={{ maxWidth: 600 }}
        onFinish={onUpdateProduct}
        autoComplete="on"
        form={form}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please input your name!' }]}
        >
          <InputComponent value = {stateProductDetails.name} onChange={handleOnChangeDetails} name="name"/>
        </Form.Item>

        <Form.Item
          label="Type"
          name="type"
          rules={[{ required: true, message: 'Please input your type!' }]}
        >
          <InputComponent value = {stateProductDetails.type} onChange={handleOnChangeDetails} name="type" />
        </Form.Item>

        <Form.Item
          label="Count InStock"
          name="countInStock"
          rules={[{ required: true, message: 'Please input your count inStock!' }]}
        >
          <InputComponent value = {stateProductDetails.countInStock} onChange={handleOnChangeDetails} name="countInStock"/>
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: 'Please input your price!' }]}
        >
          <InputComponent value = {stateProductDetails.price} onChange={handleOnChangeDetails} name="price" />
        </Form.Item>

        <Form.Item
          label="Rating"
          name="rating"
          rules={[{ required: true, message: 'Please input your rating!' }]}
        >
          <InputComponent value = {stateProductDetails.rating} onChange={handleOnChangeDetails} name="rating"/>
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please input your description!' }]}
        >
          <InputComponent value = {stateProductDetails.description} onChange={handleOnChangeDetails} name="description"/>
        </Form.Item>
        <Form.Item
          label="Image"
          name="image"
          rules={[{ required: true, message: 'Please input your image!' }]}
        >
        <WrapperUploadFile onChange={handleOnchangeAvatarDetails} maxCount={1} >
          <Button >Select File</Button>
          { stateProductDetails.image && (
              <img src={stateProductDetails.image} style={{
                height: "60px",
                width: "60px",
                borderRadius: "50%",
                objectFit: "cover",
                marginLeft: '10px'
              }} alt="avatar"/>
            )}
        </WrapperUploadFile>
        </Form.Item>
        <Form.Item  wrapperCol={{ offset:20 , span:16}}>
          <Button type="primary" htmlType="submit">
            Apply
          </Button>
        </Form.Item>
        </Form>
      </Loading>
      </DrawerComponent>
      <ModalComponent title="Xóa sản phẩm " open={isModalOpenDelete} onCancel={handleCancelDelete} onOk={handleDeleteProduct} >
      <Loading isLoading={isPendingDeleted}>
        <div>Bạn có chắc chắn muốn xóa sản phẩm này không?</div>
      </Loading>
      </ModalComponent>
    </div>
  )
}

export default AdminProduct