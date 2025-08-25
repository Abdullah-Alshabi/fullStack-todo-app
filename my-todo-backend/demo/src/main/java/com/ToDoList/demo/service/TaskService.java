package com.ToDoList.demo.service;

import com.ToDoList.demo.exception.ResourceNotFoundException;
import com.ToDoList.demo.model.Task;
import com.ToDoList.demo.repository.TaskRepository;
//import jakarta.persistence.EntityManager;
//import jakarta.persistence.PersistenceContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

//    @PersistenceContext
//    private EntityManager entityManager;

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
    }

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cannot update. Task not found with id: " + id));

        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setCompleted(taskDetails.isCompleted());
        return taskRepository.save(task);
    }

    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("cannot delete. Task not found with id: " + id));

        taskRepository.delete(task);
    }

    public void deleteAllTask() {
//        List<Task> tasks = taskRepository.findAll();
       taskRepository.findAll().forEach(task ->  taskRepository.delete(task));
    }

    public List<Task> searchByKeyword(String keyword) {
        return taskRepository.findByTitleContainingIgnoreCase(keyword);
    }
}
