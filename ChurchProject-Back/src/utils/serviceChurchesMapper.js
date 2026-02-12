// utils/serviceChurchesMapper.js

export function mapServiceChurchesDto(data) {
  return {
    name: data.name,
    description: data.description,
    people: data.people,
    gender: data.gender,
   };
}