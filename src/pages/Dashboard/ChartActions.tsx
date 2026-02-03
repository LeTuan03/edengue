import React from 'react';
import { Button, Space } from 'antd';

interface Action {
    title: string;
  
    onClick: () => void;
}

interface ChartActionsProps {
    actions: Action[];
}

const ChartActions: React.FC<ChartActionsProps> = ({ actions }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            {actions.map((action, index) => (
                <Button key={index} onClick={action.onClick} >
                    <Space>{action.title}</Space>
                </Button>
            ))}
        </div>
    );
};

export default ChartActions;
