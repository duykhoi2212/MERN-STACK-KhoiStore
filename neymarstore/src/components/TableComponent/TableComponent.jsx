import React from 'react'
import { Table} from 'antd'
import Loading from '../LoadingComponents/Loading';

const TableComponent = (props) => {
  const {selectionType = 'checkbox', data=[], isLoading = false, columns=[]} = props;
 
  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log('selectedRowKeys:', selectedRowKeys);
      console.log('selectedRows:', selectedRows);
    },
  };

  return (  
    <Loading isLoading={isLoading}>
      <Table
        rowSelection={{
          type: selectionType,
          ...rowSelection,
        }}
        columns={columns}
        dataSource={data}
        {...props}
      />
    </Loading>
  );
};

export default TableComponent;
