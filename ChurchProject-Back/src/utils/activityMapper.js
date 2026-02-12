// utils/activityMapper.js

export function mapActivityDto(data) {
  return {
    name: data.name,
    description: data.description,
    people: data.people,
    gender: data.gender,
    type: data.type,
   };
}