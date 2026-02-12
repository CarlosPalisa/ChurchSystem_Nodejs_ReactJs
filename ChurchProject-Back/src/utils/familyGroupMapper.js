export function mapFamilyGroupDto(data) {
  return {
    father: data.father,
    mother: data.mother,
    childrenUp18: data.childrenUp18, // array de ObjectId (string)
    childrenUnder18: data.childrenUnder18.map(child => ({
      name: child.name,
      age: Number(child.age)
    }))
  };
}
