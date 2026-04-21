import { IProject } from './project.interface';
import { Project } from './project.model';

// =====================
// CREATE PROJECT
// =====================
export const createProject = async (payload: IProject) => {
  try {
    const result = await Project.create(payload);
    return result;
  } catch (error) {
    throw new Error('Failed to create project');
  }
};

// =====================
// GET ALL PROJECTS
// =====================
export const getProjects = async (query: any) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      category,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (Number(page) - 1) * Number(limit);

    // =====================
    // BUILD FILTER QUERY
    // =====================
    const filter: any = {};

    // Search (title + description)
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    //  Category filter
    if (category) {
      filter.category = category;
    }

    // =====================
    // SORT OPTION
    // =====================
    const sortOption: any = {};
    sortOption[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // =====================
    // QUERY DATA
    // =====================
    const projects = await Project.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    // =====================
    // TOTAL COUNT
    // =====================
    const total = await Project.countDocuments(filter);

    return {
      data: projects,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  } catch (error: any) {
    throw new Error(error.message || 'Failed to fetch projects');
  }
};

// =====================
// GET SINGLE PROJECT
// =====================
export const getProjectById = async (id: string) => {
  try {
    const result = await Project.findById(id);
    return result;
  } catch (error) {
    throw new Error('Invalid project ID or not found');
  }
};

// =====================
// UPDATE PROJECT
// =====================
export const updateProject = async (id: string, payload: IProject) => {
  try {
    const result = await Project.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    return result;
  } catch (error) {
    throw new Error('Failed to update project');
  }
};

// =====================
// DELETE PROJECT
// =====================
export const deleteProject = async (id: string) => {
  try {
    const result = await Project.findByIdAndDelete(id);
    return result;
  } catch (error) {
    throw new Error('Failed to delete project');
  }
};
