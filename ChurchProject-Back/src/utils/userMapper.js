// utils/userMapper.js

export function mapUserDto(data) {
  return {
    member: data.name,
    church: data.description,
    userName: data.userName,
    password: data.people,
    // paswordConfirm: data.gender,
     type: data.type,
   };
}