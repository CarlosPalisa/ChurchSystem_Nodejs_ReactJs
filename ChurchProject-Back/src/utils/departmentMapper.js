// utils/departmentMapper.js

export function mapDepartmentDto(data) {
  return {
    name: data.name,
    description: data.description
   };
}