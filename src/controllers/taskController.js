import { supabase } from '../config/supabase.js';
import { AppError, handleAsync } from '../utils/errorHandler.js';
import { createTaskSchema, updateTaskSchema, bulkUpdateSchema } from '../validation/schemas.js';

export const createTask = handleAsync(async (req, res) => {
  const { error, value } = createTaskSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details.map(d => d.message).join(', '), 400);
  }

  const taskData = {
    ...value,
    user_id: req.user.id
  };

  const { data, error: dbError } = await supabase
    .from('tasks')
    .insert([taskData])
    .select()
    .single();

  if (dbError) {
    throw new AppError('Failed to create task', 500);
  }

  res.status(201).json({
    success: true,
    data: { task: data },
    message: 'Task created successfully'
  });
});

export const getTasks = handleAsync(async (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    status, 
    search,
    sortBy = 'created_at',
    sortOrder = 'desc'
  } = req.query;

  const offset = (parseInt(page) - 1) * parseInt(limit);

  let query = supabase
    .from('tasks')
    .select('*', { count: 'exact' })
    .eq('user_id', req.user.id);

  // Apply filters
  if (status) {
    query = query.eq('status', status);
  }

  if (search) {
    query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
  }

  // Apply sorting
  query = query.order(sortBy, { ascending: sortOrder === 'asc' });

  // Apply pagination
  query = query.range(offset, offset + parseInt(limit) - 1);

  const { data, error, count } = await query;

  if (error) {
    throw new AppError('Failed to fetch tasks', 500);
  }

  const totalPages = Math.ceil(count / parseInt(limit));

  res.json({
    success: true,
    data: {
      tasks: data,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalCount: count,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    }
  });
});

export const getTask = handleAsync(async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .eq('user_id', req.user.id)
    .single();

  if (error && error.code === 'PGRST116') {
    throw new AppError('Task not found', 404);
  }

  if (error) {
    throw new AppError('Failed to fetch task', 500);
  }

  res.json({
    success: true,
    data: { task: data }
  });
});

export const updateTask = handleAsync(async (req, res) => {
  const { error, value } = updateTaskSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details.map(d => d.message).join(', '), 400);
  }

  const { id } = req.params;

  const { data, error: dbError } = await supabase
    .from('tasks')
    .update(value)
    .eq('id', id)
    .eq('user_id', req.user.id)
    .select()
    .single();

  if (dbError && dbError.code === 'PGRST116') {
    throw new AppError('Task not found', 404);
  }

  if (dbError) {
    throw new AppError('Failed to update task', 500);
  }

  res.json({
    success: true,
    data: { task: data },
    message: 'Task updated successfully'
  });
});

export const deleteTask = handleAsync(async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', req.user.id);

  if (error) {
    throw new AppError('Failed to delete task', 500);
  }

  res.json({
    success: true,
    message: 'Task deleted successfully'
  });
});

export const bulkUpdateTasks = handleAsync(async (req, res) => {
  const { error, value } = bulkUpdateSchema.validate(req.body);
  if (error) {
    throw new AppError(error.details.map(d => d.message).join(', '), 400);
  }

  const { taskIds, updates } = value;

  const { data, error: dbError } = await supabase
    .from('tasks')
    .update(updates)
    .in('id', taskIds)
    .eq('user_id', req.user.id)
    .select();

  if (dbError) {
    throw new AppError('Failed to update tasks', 500);
  }

  res.json({
    success: true,
    data: { 
      updatedTasks: data,
      count: data.length
    },
    message: `${data.length} tasks updated successfully`
  });
});