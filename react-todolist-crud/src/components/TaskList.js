import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';

function TaskList({ tasks, deleteTask, editTask }) {
  return (
    <ListGroup>
      {tasks.map((task, index) => (
        <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
          <span>{task}</span>
          <div>
            <Button variant="warning" size="sm" onClick={() => editTask(index)}>Edit</Button>{' '}
            <Button variant="danger" size="sm" onClick={() => deleteTask(index)}>Hapus</Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

export default TaskList;
