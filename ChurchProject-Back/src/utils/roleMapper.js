// utils/rolessMapper.js

export function mapRolesDto(data) {
  return {
    name: data.name,
    hierarchy: data.hierarchy,
    description: data.description
   };
}